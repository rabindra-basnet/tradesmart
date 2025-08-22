import fitz  # PyMuPDF for PDF processing
import pytesseract
from PIL import Image
import json
import re
import requests
import os
import logging


# Ollama API URL
OLLAMA_API_URL = "http://localhost:11434/api/chat"

# Create log folder if it doesn't exist
log_folder_path = os.path.join(os.getcwd(), "logs")
if not os.path.exists(log_folder_path):
    os.makedirs(log_folder_path)

log_file = os.path.join(log_folder_path, "fileprocessing.log")

# Set up logging to write logs to a file
logging.basicConfig(
    filename=log_file,
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s",
)

logging.info(f"Logging to file: {log_file}")


def send_and_process_to_ollama(prompt: str) -> dict:
    """Send a prompt to Ollama, process the response, clean up any JSON issues, and return the structured response."""
    
    payload = {
        "model": "llama3:8b",
        "prompt": prompt,
        "max_tokens": 1000,
        "temperature": 1,
    }

    print(f"Sending prompt to Ollama: {prompt}")

    try:
        # Send the POST request to Ollama API
        response = requests.post(
            url=OLLAMA_API_URL,
            headers={"Content-Type": "application/json"},
            json=payload,  # Directly use json=payload instead of data=json.dumps(payload)
        )

        # Log the response status
        if response.status_code != 200:
            print(f"Ollama API request failed with status code {response.status_code}")
            return {
                "success": False,
                "error": "Request to Ollama API failed.",
                "raw_response": response.text,
            }

        print(f"Received response from Ollama API: {response.text[:500]}...")  # Log first 500 characters

        complete_response = ""
        for line in response.text.splitlines():
            if line.strip():
                try:
                    chunk = json.loads(line)
                    print('Chunk', chunk)
                    complete_response += chunk.get("response", "")
                    print(f"Chunk response: {chunk.get('response', '')}")

                    if chunk.get("done", False):  # End of response
                        print("End of response detected (done: true). Breaking out of loop.")
                        break

                except json.JSONDecodeError:
                    print(f"Skipping invalid JSON chunk: {line[:100]}...")  # Log only first 100 chars

        print(f"Aggregated response: {complete_response[:500]}...")  # Log first 500 characters

        # Extract valid JSON structure from the aggregated response
        match = re.search(r"(\{.*\})", complete_response, re.DOTALL)
        if not match:
            print("Invalid JSON structure found in response.")
            return {"success": False, "error": "Invalid JSON structure received."}

        cleaned_response = match.group(1)

        # Clean up common JSON issues
        cleaned_response = re.sub(r",\s*}", "}", cleaned_response)  # Remove trailing commas before }
        cleaned_response = re.sub(r",\s*]", "]", cleaned_response)  # Remove trailing commas before ]
        cleaned_response = re.sub(r'"NA"', "null", cleaned_response)  # Replace "NA" with null

        # Ensure JSON keys are properly quoted
        cleaned_response = re.sub(r'(?<!")(\b[a-zA-Z_][a-zA-Z0-9_]*)(?=\s*:)', r'"\1"', cleaned_response)

        try:
            # Parse the cleaned JSON response
            parsed_json = json.loads(cleaned_response)
            return {"success": True, "response": parsed_json}

        except json.JSONDecodeError as e:
            print(f"Failed to decode cleaned JSON: {e}")
            return {"success": False, "error": "Failed to clean and parse the JSON response."}

    except requests.exceptions.RequestException as e:
        print(f"Error making request to Ollama: {e}")
        return {
            "success": False,
            "error": "Request to Ollama failed.",
            "raw_response": str(e),
        }
def extract_text(file_path: str, file_type: str) -> str:
    """
    Extract text from a file, either PDF or Image (PNG/JPG/JPEG).
    """
    try:
        if file_type == "pdf":
            # Extract text from PDF
            doc = fitz.open(file_path)
            logging.info(f"Number of pages in PDF: {len(doc)}")

            text = " ".join(
                page.get_text("text").replace("\n", " ").strip() for page in doc
            )
            if text:
                logging.info(f"Extracted text from PDF: {text[:500]}")
            else:
                logging.warning("No text found in PDF.")
            return text

        elif file_type in {"png", "jpg", "jpeg"}:
            # Extract text from Image using OCR
            img = Image.open(file_path)
            text = pytesseract.image_to_string(img)
            logging.info(f"Extracted text from Image: {text[:500]}")
            return text

        else:
            logging.error(f"Unsupported file type: {file_type}")
            raise ValueError(f"Unsupported file type: {file_type}")

    except Exception as e:
        # Log the error and return an empty string
        logging.error(f"Error extracting text from {file_type} file {file_path}: {e}")
        return ""


def get_all_file_data(file_path: str) -> dict:
    """
    Extracts text from a file based on its type (PDF or Image) from the given file path.
    """
    try:
        # Check if the file exists at the provided path
        if not os.path.exists(file_path):
            return {"status": "error", "message": "File not found."}

        # Get the file extension
        file_extension = file_path.split(".")[-1].lower()

        # Extract text from the file based on its type (PDF or Image)
        extracted_text = extract_text(file_path, file_extension)
        print(extracted_text)

        # # Prepare the prompt for Ollama processing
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
            "    },\n"
            '    "gstId": "NA"\n'
            "  },\n"
            '  "billingInformation": [\n'
            "    {\n"
            '      "invoiceNo": "Invoice Number",\n'
            '      "invoiceDate": "Invoice Date",\n'
            '      "salesOrder": "Sales Order Number",\n'
            '      "serviceContractNumber": "NA"\n'
            "    }\n"
            "  ],\n"
            '  "customerInformation": [\n'
            "    {\n"
            '      "customerNo": "Customer Number",\n'
            '      "purchaseAgreement": "Purchase Agreement Number",\n'
            '      "customerOrderNo": "Customer Order Number",\n'
            '      "customerOrderDate": "Order Date",\n'
            '      "dealId": "NA",\n'
            '      "email": "Email",\n'
            '      "customer_name": "Customer Contact Name"\n'
            "    }\n"
            "  ],\n"
            '  "paymentInstructions": [\n'
            "    {\n"
            '      "bankName": "Bank Name",\n'
            '      "iban": "NA",\n'
            '      "swiftCode": "Swift Code",\n'
            '      "accountNo": "Account Number",\n'
            '      "termsOfPayment": "Payment Terms",\n'
            '      "dueDate": "NA"\n'
            "    }\n"
            "  ],\n"
            '  "soldTo": {\n'
            '    "name": "Sold-To Company Name",\n'
            '    "address": {\n'
            '      "street": "Street Name",\n'
            '      "city": "City",\n'
            '      "state": "State",\n'
            '      "zip": "ZIP Code"\n'
            "    }\n"
            "  }\n"
            "}\n\n"
            f"Extracted Text:\n{extracted_text}"
        )

        # Send the prompt to Ollama and process the response
        extract_response = send_and_process_to_ollama(prompt)

        # Return the extracted text
        return {"status": True, "message": extract_response, "extract": extracted_text}

    except Exception as e:
        logging.error(f"Error processing file {file_path}: {e}")
        return {"status": "error", "message": str(e)}


# Example usage:
file_path = "/home/cas/frappe-bench/apps/tradesmart/tradesmart/PI_for_Redington_-_2nd_Performa[1].pdf"  # Provide the full file path directly
result = get_all_file_data(file_path)
print(result)
