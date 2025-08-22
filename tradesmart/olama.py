import frappe
import fitz  # PyMuPDF for PDF processing
import pytesseract
from PIL import Image
import json
import re
from frappe import _
import requests
import os


log_folder_path = os.path.join(frappe.utils.get_site_path(), "logs")

if not os.path.exists(log_folder_path):
    os.makedirs(log_folder_path)

log_file = os.path.join(log_folder_path, "fileprocessing.log")

# Set up the Frappe logger to write logs to a file
frappe.logger().info(f"Logging to file: {log_file}")

OLLAMA_API_URL = "http://localhost:11434/api/generate"
# OLLAMA_API_URL = "https://normally-poetic-ferret.ngrok-free.app/api/generate"




def send_and_process_to_ollama(prompt: str) -> dict:
    """Send prompt to Ollama, process the response, clean up any JSON issues, and return the structured response."""
    
    payload = {
        "model": "llama3.2:3b",
        "prompt": prompt,
        "max_tokens": 10000,
        "temperature": 1,
  
    }

    frappe.logger().info(f"Sending prompt to Ollama: {prompt}")

    try:
        # Send the POST request to Ollama API
        response = requests.post(
            url=OLLAMA_API_URL,
            headers={"Content-Type": "application/json"},
            data=json.dumps(payload)
        )

        # Log the response status
        if response.status_code != 200:
            frappe.logger().error(f"Ollama API request failed with status code {response.status_code}")
            return {"success": False, "error": _("Request to Ollama API failed."), "raw_response": response.text}

        frappe.logger().info(f"Received response from Ollama API: {response.text[:20000]}...")  # Log only the first 200 characters to avoid flooding logs

        complete_response = ""
        for line in response.text.splitlines():
            if line:
                try:
                    # Decode each chunk and aggregate
                    decoded_line = frappe.safe_decode(line)
                    frappe.logger().info(f"Processing chunk: {decoded_line}")  # Log the raw chunk data
                    
                    chunk = json.loads(decoded_line)
                    print("chunk", chunk)
                    complete_response += chunk.get("response", "")
                    
                    # Log the chunk's response part
                    frappe.logger().info(f"Chunk response: {chunk.get('response', '')}")
                    
                    if chunk.get("done", False):  # End of response
                        frappe.logger().info("End of response detected (done: true). Breaking out of loop.")
                        break
                except json.JSONDecodeError:
                    frappe.logger().warning(f"Invalid JSON chunk: {frappe.safe_decode(line)}")  # Log malformed chunks

        frappe.logger().info(f"Aggregated response: {complete_response[:500]}...")  # Log first 500 characters

        # Extract valid JSON structure from the aggregated response
        match = re.search(r"(\{.*\})", complete_response, re.DOTALL)
        if not match:
            frappe.logger().error("Invalid JSON structure found in response.")
            return {"success": False, "error": _("Invalid JSON structure received.")}

        cleaned_response = match.group(1)

        # Clean up common JSON issues
        cleaned_response = re.sub(r",\s*}", "}", cleaned_response)  # Remove trailing commas
        cleaned_response = re.sub(r",\s*]", "]", cleaned_response)
        cleaned_response = re.sub(r'"NA"', "null", cleaned_response)  # Replace "NA" with null
        cleaned_response = re.sub(r'(?<!")([a-zA-Z0-9_]+)(?=\s*:)', r'"\1"', cleaned_response)
        cleaned_response = cleaned_response.strip()

        try:
            # Parse the cleaned JSON response
            parsed_json = json.loads(cleaned_response)
            return {"success": True, "response": parsed_json}
            # return parsed_json
        
        except json.JSONDecodeError as e:
            frappe.logger().error(f"Failed to decode cleaned JSON: {e}")
            return {"success": False, "error": _("Failed to clean and parse the JSON response.")}

    except requests.exceptions.Timeout:
        frappe.logger().error("Request to Ollama timed out.")
        return {"success": False, "error": _("Request to Ollama timed out."), "raw_response": "Timeout error"}

    except requests.exceptions.RequestException as e:
        frappe.logger().error(f"Error making request to Ollama: {e}")
        return {"success": False, "error": _("Request to Ollama failed."), "raw_response": str(e)}



def extract_text(file_path: str, file_type: str) -> str:
    """
    Extract text from a file, either PDF or Image (PNG/JPG/JPEG).
    """
    try:
        
        if file_type == "pdf":
            # Extract text from PDF
            text = " ".join(
                page.get_text("text").replace("\n", " ").strip()
                for page in fitz.open(file_path)
            )
            frappe.logger().info(f"Extracted text from PDF: {text[:5000]}") 
            return text

        elif file_type in {"png", "jpg", "jpeg"}:
            pytesseract.pytesseract.tesseract_cmd = '/usr/bin/tesseract'
            # Extract text from Image using OCR
            img = Image.open(file_path)
            text = pytesseract.image_to_string(img)
            frappe.logger().info(f"Extracted text from Image: {text[:5000]}") 
            return text

        else:
            frappe.logger().error(f"Unsupported file type: {file_type}")
            frappe.throw(_("Unsupported file type: {0}").format(file_type))

    except Exception as e:
        # Log the error and return an empty string
        frappe.logger().error(f"Error extracting text from {file_type} file {file_path}: {e}")
        return ""

@frappe.whitelist(allow_guest=True)
def get_all_file_data(file_url):
    """
    Extracts text from a file based on its type (PDF or Image) from the given URL.
    """
    try:
        # Extract the file name from the URL (assuming it's after '/files/')
        file_name = file_url.split('/')[-1]

        # Fetch the file document from the database using the file name
        file_doc = frappe.get_all("File", filters={"file_name": file_name}, limit=1)

        if not file_doc:
            return {"status": "error", "message": "File not found."}

        # Get the first matching file document
        file_doc = frappe.get_doc("File", file_doc[0].name)


        
        # Get the full path of the file
        file_path = file_doc.get_full_path()
        file_extension = file_path.split(".")[-1].lower()

        # Extract text from the file based on its type (PDF or Image)
        extracted_text = extract_text(file_path, file_extension)

        prompt = (
            "Please extract the data from the provided PDF text and convert it into a valid JSON structure. Use NA for any missing or unavailable data.\n\n"
            "Ensure that:\n"
            "1. The JSON follows the exact structure below.\n"
            "2. All key names and values are correctly formatted.\n"
            "3. Do not include any explanation or text outside the JSON response. Only return the JSON.\n\n"
            "**Example JSON structure**:\n\n"
            "{\n"
            '  "attentionTo": {\n'
            '    "name": "Company Name",\n'
            '    "address": {\n'
            '      "street": "Street Name",\n'
            '      "city": "City",\n'
            '      "state": "State",\n'
            '      "zip": "ZIP Code"\n'
            '    },\n'
            '    "gstId": "NA"\n'
            '  },\n'
            '  "billingInformation": [\n'
            '    {\n'
            '      "invoiceNo": "Invoice Number",\n'
            '      "invoiceDate": "Invoice Date",\n'
            '      "salesOrder": "Sales Order Number",\n'
            '      "serviceContractNumber": "NA"\n'
            '    }\n'
            '  ],\n'
            '  "customerInformation": [\n'
            '    {\n'
            '      "customerNo": "Customer Number",\n'
            '      "purchaseAgreement": "Purchase Agreement Number",\n'
            '      "customerOrderNo": "Customer Order Number",\n'
            '      "customerOrderDate": "Order Date",\n'
            '      "dealId": "NA",\n'
            '      "email": "Email",\n'
            '      "customer_name": "Customer Contact Name"\n'
            '    }\n'
            '  ],\n'
            '  "paymentInstructions": [\n'
            '    {\n'
            '      "bankName": "Bank Name",\n'
            '      "iban": "NA",\n'
            '      "swiftCode": "Swift Code",\n'
            '      "accountNo": "Account Number",\n'
            '      "termsOfPayment": "Payment Terms",\n'
            '      "dueDate": "NA"\n'
            '    }\n'
            '  ],\n'
            '  "soldTo": {\n'
            '    "name": "Sold-To Company Name",\n'
            '    "address": {\n'
            '      "street": "Street Name",\n'
            '      "city": "City",\n'
            '      "state": "State",\n'
            '      "zip": "ZIP Code"\n'
            '    }\n'
            '  },\n'
            '  "shipTo": {\n'
            '    "name": "Ship-To Company Name",\n'
            '    "address": {\n'
            '      "street": "Street Name",\n'
            '      "city": "City",\n'
            '      "state": "State",\n'
            '      "zip": "ZIP Code"\n'
            '    },\n'
            '    "incoterms": "Incoterms"\n'
            '  },\n'
            '  "items": [\n'
            '    {\n'
            '      "productDescription": "Product Description",\n'
            '      "quantity": "Quantity",\n'
            '      "unitPrice": "Unit Price",\n'
            '      "netPriceUsd": "Net Price",\n'
            '      "gstPercentage": "NA"\n'
            '    }\n'
            '  ]\n'
            '}\n\n'
            "**Now, please extract the following data from the PDF text and structure it into the exact JSON format above**:\n"
            f"{extracted_text}"
        )

        extract_response = send_and_process_to_ollama(prompt)

        # Return the extracted text
        return {"status": True, "message": extract_response, "extract": extracted_text}

    except Exception as e:
        return {"status": "error", "message": str(e)}

