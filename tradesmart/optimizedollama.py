import frappe
import fitz  # PyMuPDF
import pytesseract
from PIL import Image
import json
import re
import requests
import os
from json import JSONDecodeError

# Configure logger
log_folder = os.path.join(frappe.utils.get_site_path(), "logs/")
os.makedirs(log_folder, exist_ok=True)
frappe.logger("PDF Processor").addHandler(frappe.logging.FileHandler(os.path.join(log_folder, "pdf_processor.log")))

OLLAMA_API_URL = "http://localhost:11434/api/generate"
MAX_RETRIES = 3
JSON_KEYS = {
    "required": ["attentionTo", "billingInformation", "items"],
    "optional": ["customerInformation", "paymentInstructions", "soldTo", "shipTo"]
}

def extract_json(text: str) -> dict:
    """Robust JSON extraction using multiple fallback methods"""
    text = text.replace("'", '"').replace("None", "null").replace("nan", "null")
    
    # Method 1: Find first valid JSON object
    decoder = json.JSONDecoder()
    for match in re.finditer(r"{.*}", text, re.DOTALL):
        try:
            return decoder.decode(match.group())
        except JSONDecodeError:
            continue
    
    # Method 2: Try parsing line by line
    for line in text.splitlines():
        line = line.strip()
        if line.startswith("{") and line.endswith("}"):
            try:
                return json.loads(line)
            except JSONDecodeError:
                continue
    
    return {}

def optimize_prompt(extracted_text: str) -> str:
    """Create optimized prompt for LLM processing"""
    return f"""
    Extract structured data from this document and return ONLY valid JSON. Follow these rules:
    1. Use null for missing values
    2. Maintain this structure:
    {{
        "attentionTo": {{"name", "address": {{"street", "city", "state", "zip"}}, "gstId"}},
        "billingInformation": [{{"invoiceNo", "invoiceDate", "salesOrder", "serviceContractNumber"}}],
        "items": [{{"productDescription", "quantity", "unitPrice", "netPriceUsd", "gstPercentage"}}]
    }}
    3. Keep values as strings unless numerical
    4. Never add comments or explanations
    
    Document Content:
    {extracted_text[:20000]}  # Limit to 15k chars for efficiency
    """

def process_with_ollama(prompt: str) -> dict:
    """Handle Ollama API communication with retries and fallbacks"""
    headers = {"Content-Type": "application/json"}
    payload = {
        "model": "deepseek-coder:latest",
        "prompt": prompt,
        "format": "json",
        "stream": False,
        "options": {"temperature": 0.3}
    }

    for attempt in range(MAX_RETRIES):
        try:
            response = requests.post(OLLAMA_API_URL, json=payload, headers=headers, timeout=30)
            response.raise_for_status()
            
            if response.json().get("done"):
                raw_json = extract_json(response.json().get("response", ""))
                if validate_json_structure(raw_json):
                    return raw_json
                
        except (requests.exceptions.RequestException, JSONDecodeError) as e:
            frappe.logger().error(f"Attempt {attempt+1} failed: {str(e)}")
            if attempt == MAX_RETRIES - 1:
                return {"error": f"API request failed after {MAX_RETRIES} attempts"}

    return {"error": "Max retries exceeded"}

def validate_json_structure(data: dict) -> bool:
    """Validate minimum required structure"""
    if not isinstance(data, dict):
        return False
    
    # Check required top-level keys
    for key in JSON_KEYS["required"]:
        if key not in data:
            return False
    
    # Validate items structure
    if not isinstance(data.get("items", []), list):
        return False
    
    return True

def enhanced_text_extraction(file_path: str, file_type: str) -> str:
    """Improved text extraction with preprocessing"""
    try:
        if file_type == "pdf":
            text = []
            with fitz.open(file_path) as doc:
                for page in doc:
                    text.append(page.get_text("text").replace("\n", " "))
            return " ".join(text)
        
        if file_type in {"png", "jpg", "jpeg"}:
            return pytesseract.image_to_string(Image.open(file_path))
        
        raise ValueError(f"Unsupported file type: {file_type}")
    
    except Exception as e:
        frappe.logger().error(f"Text extraction failed: {str(e)}")
        return ""

@frappe.whitelist(allow_guest=True)
def get_structured_data(file_url: str) -> dict:
    """Main endpoint for structured data extraction"""
    try:
        file_name = file_url.split('/')[-1]
        file_doc = frappe.get_doc("File", {"file_name": file_name})
        
        if not file_doc:
            return {"error": "File not found"}
        
        file_path = file_doc.get_full_path()
        file_type = file_path.split(".")[-1].lower()
        
        extracted_text = enhanced_text_extraction(file_path, file_type)
        if not extracted_text:
            return {"error": "No text extracted from document"}
        
        prompt = optimize_prompt(extracted_text)
        result = process_with_ollama(prompt)
        
        return {
            "status": "success" if "error" not in result else "error",
            "data": result
        }
    
    except Exception as e:
        frappe.logger().error(f"Processing failed: {str(e)}")
        return {"status": "error", "message": str(e)}