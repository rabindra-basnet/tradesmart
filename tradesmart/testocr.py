import fitz  # PyMuPDF
import pytesseract
from PIL import Image
import requests
import json
import re

OLLAMA_API_URL = "http://localhost:11434/api/generate"  # Replace with your actual Ollama API URL



# def send_and_process_to_ollama(prompt: str):
#     """Send prompt to Ollama, process the response in chunks, and return the structured response."""
    
#     payload = {
#         "model": "llama3.2:3b",
#         "prompt": prompt,
#         "max_tokens": 10000,
#         "temperature": 1,
#     }

#     try:
#         # Send the POST request to Ollama API with streaming enabled
#         with requests.post(
#             url=OLLAMA_API_URL,
#             headers={"Content-Type": "application/json"},
#             data=json.dumps(payload),
#             stream=True,  # Enable streaming
#             timeout=200  # Set timeout in seconds
#         ) as response:
#             # Check for a successful response
#             if response.status_code != 200:
#                 print(f"Ollama API request failed with status code {response.status_code}")
#                 return {"success": False, "error": "Request to Ollama API failed.", "raw_response": response.text}

#             # Process the response in chunks
#             structured_response = []
#             for chunk in response.iter_lines():  # Iterate over each line in the response
#                 if chunk:
#                     # Decode and process the chunk
#                     decoded_chunk = chunk.decode('utf-8')
#                     try:
#                         json_chunk = json.loads(decoded_chunk)  # Parse the JSON chunk
#                         structured_response.append(json_chunk)  # Append to the list
#                         print(f"Received chunk: {json_chunk}")  # Print each chunk
#                     except json.JSONDecodeError:
#                         print(f"Failed to decode chunk: {decoded_chunk}")  # Handle JSON decode errors

#             return {"success": True, "response": structured_response}

#     except requests.exceptions.Timeout:
#         print("Request to Ollama timed out.")
#         return {"success": False, "error": "Request to Ollama timed out."}

#     except requests.exceptions.RequestException as e:
#         print(f"Error making request to Ollama: {e}")
#         return {"success": False, "error": "Request to Ollama failed.", "raw_response": str(e)}


def send_and_process_to_ollama(prompt: str) -> dict:
    """Send prompt to Ollama, process the response, clean up any JSON issues, and return the structured response."""
    
    payload = {
        "model": "llama3.2:3b",
        "prompt": prompt,
        "max_tokens": 1000,
        "temperature": 1   
    }

    print(f"Sending prompt to Ollama: {prompt}")

    try:
        # Send the POST request to Ollama API
        response = requests.post(
            url=OLLAMA_API_URL,
            headers={"Content-Type": "application/json"},
            data=json.dumps(payload),
        )

        # Log the response status
        if response.status_code != 200:
            print(f"Ollama API request failed with status code {response.status_code}")
            return {"success": False, "error": _("Request to Ollama API failed."), "raw_response": response.text}

        print(f"Received response from Ollama API: {response.text[:20000]}...")  # Log only the first 200 characters to avoid flooding logs

        complete_response = ""
        for line in response.text.splitlines():
            if line:
                try:
                    # Decode each chunk and aggregate
                    # decoded_line = safe_decode(line)
                    # frappe.logger().info(f"Processing chunk: {decoded_line}")  # Log the raw chunk data
                    
                    chunk = json.loads(line)
                    complete_response += chunk.get("response", "")
                    
                    # Log the chunk's response part
                    print(f"Chunk response: {chunk.get('response', '')}")
                    
                    if chunk.get("done", False):  # End of response
                        print("End of response detected (done: true). Breaking out of loop.")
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
            # return {"success": True, "response": parsed_json}
            return parsed_json
        
        except json.JSONDecodeError as e:
            print(f"Failed to decode cleaned JSON: {e}")
            return {"success": False, "error": _("Failed to clean and parse the JSON response.")}

    except requests.exceptions.RequestException as e:
        print(f"Error making request to Ollama: {e}")
        return {"success": False, "error": _("Request to Ollama failed."), "raw_response": str(e)}



def extract_text(file_path: str, file_type: str) -> str:
    """
    Extract text from a file, either PDF or Image (PNG/JPG/JPEG).
    """
    try:
        # Uncomment and set the correct path if Tesseract is not in PATH
        pytesseract.pytesseract.tesseract_cmd = '/usr/bin/tesseract'
        
        if file_type == "pdf":
            # Extract text from PDF
            text = " ".join(
                page.get_text("text").replace("\n", " ").strip()
                for page in fitz.open(file_path)
            )
            print(f"Extracted text from PDF: {text[:5000]}")  # Print the first 5000 characters
            return text

        elif file_type in {"png", "jpg", "jpeg"}:
            # Extract text from Image using OCR
            img = Image.open(file_path)
            text = pytesseract.image_to_string(img)
            print(f"Extracted text from Image: {text[:5000]}")  # Print the first 5000 characters
            return text

        else:
            print(f"Unsupported file type: {file_type}")
            raise ValueError(f"Unsupported file type: {file_type}")

    except Exception as e:
        # Log the error and return an empty string
        print(f"Error extracting text from {file_type} file {file_path}: {e}")
        return ""

# Example usage
if __name__ == "__main__":
    # Example file paths (replace with actual paths)
    pdf_file_path = "/home/cas/frappe-bench/apps/tradesmart/tradesmart/PI for HP.pdf"
    image_file_path = "/home/cas/frappe-bench/apps/tradesmart/tradesmart/image.png"

    # Extract text from PDF
    pdf_text = extract_text(pdf_file_path, "pdf")
    print("Extracted text from PDF:", pdf_text)

    # Send extracted text to Ollama for structured JSON output
    if pdf_text:
        ollama_response = send_and_process_to_ollama(pdf_text)
        print("Ollama response for PDF:", ollama_response)

    # # Extract text from Image
    # image_text = extract_text(image_file_path, "png")
    # print("Extracted text from Image:", image_text)

    # # Send extracted text to Ollama for structured JSON output
    # if image_text:
    #     ollama_response = send_and_process_to_ollama(image_text)
    #     print("Ollama response for Image:", ollama_response)