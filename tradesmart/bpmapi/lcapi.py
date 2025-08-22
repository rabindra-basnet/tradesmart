# api_integration.py
import requests
import frappe
from frappe import _
import xml.etree.ElementTree as ET

@frappe.whitelist()
def lc_api_submit(doc, method):
    try:
        # Get session ID from the third-party application
        session_id = get_session_id()
        
        
        # Push data to the third-party application
        push_data_to_third_party(doc, session_id)
        
        # Release the session or logout
        release_session(session_id)
    except Exception as e:
        frappe.throw(_("Error during third-party API interaction: {0}").format(str(e)))

def get_session_id():
    connect_url = "http://192.168.10.253:8080/WFRestFulWebServices/ngone/Restful/casngone/WMConnect/?userName=supervisor&UserExist=N"
    xml_body = """<?xml version="1.0"?>
    <WMConnect_Input>
        <Option>WMConnect</Option>
        <EngineName>iBPSNMB</EngineName>
        <ApplicationInfo></ApplicationInfo>
        <Participant>
            <Scope></Scope>
            
            <Locale>en-us</Locale>
            <participantType>U</participantType>
        </Participant>
    </WMConnect_Input>
    """
    password = "System@123"
    
    headers = {
        "Content-Type": "application/xml",
        "Password": password
    }
    
    try:
        response = requests.post(connect_url, data=xml_body, headers=headers)
        root = ET.fromstring(response.content)
        session_id = root.findtext('.//SessionId')
        if session_id:
            frappe.msgprint(f"Session ID: {session_id}")
            return session_id
    except:
        frappe.throw("Session ID not found in the response. User might already be logged in.")

def push_data_to_third_party(doc, session_id):
    url = "http://192.168.10.253:8080/WFRestFulWebServices/ngone/Restful/casngone/WFUploadWorkItem"
    
    params = {
        "processDefId": "13",
        "initiateFromActivityId": "3",
        "attributes": (
            # LC issuance Form 
            # f"ctsmlcworkitemnumber{doc.work_item_number}"
            # f"LCcifID{doc.branch_name}"   
            # f"ctsMLCTask{doc.trade_services}"
            # f"LCchannel{doc.channel}"
            # f"LCrequestType{doc.sol_id}"
            # New Section
            f"LCtype{doc.request_type}"
            f"LCcifID{doc.initiated_by}"  
            f"LCtype{doc.type_of_lc}"

            # Applicant Details
            f"ctsMLCCustId{doc.cif_id}"

            #APPLICANT NAME AND ADDRESS
            f"ctsMLCAppName{doc.applicant_name}"
            f"ctsMLCAppPhone{doc.applicant_phone_no}"
            f"ctsMLCAppPan{doc.applicant_pan_no}"
            # 
            f"ctsMLCAppExim{doc.applicant_email}"
            f"ctsMLCAppPostal{doc.applicant_postal_code}"
            # Not found
            f"LcaccountNumber{doc.account_number}"
            #
            f"ctsMLCAppAddOne{doc.applicant_address_1}"
            f"ctsMLCAppAddOne{doc.applicant_address__2}"
            f"ctsMLCAppAddOne{doc.applicant_address__3}"
            f"ctsMLCAppCountry{doc.applicant_country}"
            f"ctsMLCAppExim{doc.applicant_exim_code}"
            
            # Beneficiary Details
            f"ctsMLCBeneName{doc.beneficiary_name}"
            f"ctsMLCBeneAddOne{doc.beneficiary_address_1}"
            f"ctsMLCBeneEmail{doc.email}"
            f"ctsMLCBeneExim{doc.exim_code}"
            # section = #
            # f"ctsMLCBenePhone{doc.custom_phone_no}"
            # f"LCbPhone{doc.beneficiary_account_number}"
            f"ctsMLCBeneAddTwo{doc.beneficiary_address_2}"
            f"LCbPhone{doc.mobile_code}"
            #
            f"ctsMLCBeneCountry{doc.country}"
            f"ctsMLCBeneAddthree{doc.beneficiary_address_3}"
            f"ctsMLCBenePhone{doc.phone_number}"
            # Bank Name Information
            f"LCbPhone {doc.bank_name_information}"


            
            #LC Details
          
            # Checkbox
            f"ctsMLCTransBank{doc.transferra}"
            f"ctsMLCRevolving{doc.revolving}"

            f"LCbMobileCode{doc.open_ended}"
            #
            f"LCbMobileCode{doc.back_to_back}"
            f"LCbMobileCode{doc.red_letter}"
            f"LCbMobileCode{doc.standby}"

            #
            f"ctsMLCFormOfDoc{doc.form_of_documentary_credits}"
            f"ctsMLCExpPlace{doc.place_of_expire}"
            f"ctsMLCTolPlus{doc.tolerance_positive}"
            f"ctsMLCFXRate{doc.fx_rate}"
            f"ctsMLCTransferable{doc.transferable_lc}"

            #
            f"ctsMLCDateOfIssue{doc.date_of_issue}"
            f"ctsMLCExpdate{doc.date_of_expiry}"
            f"ctsMLCTolNeg{doc.tolerance_negative}"

            #
            f"LCbMobileCode{doc.amount_lcy_value}"

            #
            f"ctsMLCAppRules{doc.applicable_rules}"
            f"ctsMLCDCCAmtCurrCode{doc.amount_currency_code}"
            f"ctsMLCDCCAmtFigures{doc.max_credit_amount}"
            f"ctsMLCDCACurrCode{doc.charge_code}"

            #
            f"ctsMLCLCTransTo{doc.lc_transferred_to}"
            f"ctsMLCDCAAmt{doc.amount_amount}"
            f"ctsMLCAddAmtCov{doc.add_amount_covered}"
            f"ctsMLCRefToPreAdvice{doc.ref_to_pre_advice}"

            #Credit Avaiable With
            f"lc_bankname{doc.credit_avaiable_with}"

            # checkbox
            f"lc_bankname{doc.payment}"
            f"lc_bankname{doc.negotiation}"
            f"lc_bankname{doc.acceptance}"
            f"lc_bankname{doc.deferred_payment}"
            f"lc_bankname{doc.mixed_amount}"

            #Credit Available By
            f"ctsMLCBeneDraftAt{doc.drafts_at42c}"
            f"ctsMLCDrawee{doc.drawee}"
            #
            f"ctsMLCDeferredPayDetails{doc.deferred_payment_details}"
            f"ctsMLCMixedPayDetails{doc.mixed_payment_details}"
            #
            f"ctsMLCtenor{doc.tenor}"
            f"ctsMLCDueDateInd{doc.due_date_indicator}"
            f"ctsMLCPartialShip{doc.partial_shipment}"
            f"ctsMLCPortOfDiscg{doc.port_of_discharge}"
            f"ctsMLCInTransitTo{doc.in_transit_to}"
            f"ctsMLCShipmentMode{doc.shipment_mode}"
            #
            f"ctsMLCTranshipment{doc.transhipment}"
            f"ctsMLCPlaceOfFinalDest{doc.place_of_final_destination}"
            f"ctsMLCShipmentPeriod{doc.shipment_period}"
            #
            f"ctsMLCPlaceOftakingInchg{doc.place_of_taking_in_chargedispatch}"
            f"ctsMLCLatestDateOfShip{doc.latest_date_of_shipment}"
            f"ctsMLCPeriodOfPres{doc.period_of_presentation}"
            #
            f"ctsMLCPortOfLoading{doc.port_of_loading}" 
            f"ctsMLCCustomsEntryPoint{doc.custom_entry_point}" 

            # Check 
            f"lc_bankname{doc.show_hide}" 
            #Goods and Services Details
            f"lc_bankname{doc.delivery_terms}" 
            f"lc_bankname{doc.mode_of_tansport}" 
            # get_total_amount_including_charges_section
            f"lc_bankname{doc.total_amount_including_charges}" 
            f"lc_bankname{doc.charges_amount_date}"      
        ), 

        "documents": ""
    }
    
    headers = {
        "sessionId": session_id
    }

    try:
        response = requests.post(url, params=params, headers=headers)
        
        # Logging request and response details for debugging
        frappe.logger().info(f"Request URL: {url}")
        frappe.logger().info(f"Request Headers: {headers}")
        frappe.logger().info(f"Request Params: {params}")
        frappe.logger().info(f"Response Status Code: {response.status_code}")
        frappe.logger().info(f"Response Content: {response.content}")

        if response.status_code == 200:
            # Parse XML response
            root = ET.fromstring(response.text)
            description_element = root.find('.//ProcessInstanceId')
            if description_element is not None:
                process_id = description_element.text
                frappe.msgprint(f"Data has been successfully pushed to the DMS with PID {process_id}.")
                
            else:
                frappe.msgprint("ProcessInstanceId tag not found in the XML response.")
        else:
            frappe.throw(_("Failed to push data to the third-party application. Status Code: {0}").format(response.status_code))

    except requests.exceptions.RequestException as e:
        frappe.logger().error(f"Request error occurred: {e}")
        frappe.throw(_("Request error occurred: {0}").format(e))
    except ET.ParseError as e:
        frappe.logger().error(f"Error parsing XML: {e}")
        frappe.throw(_("Error parsing XML: {0}").format(e))
    except Exception as err:
        frappe.logger().error(f"An error occurred while pushing data: {err}")
        frappe.throw(_("An error occurred while pushing data: {0}").format(err))

def release_session(session_id):
    url = "http://192.168.10.253:8080/WFRestFulWebServices/ngone/Restful/casngone/WMDisconnect?userName=Supervisor"
    headers = {
        "Content-Type": "application/xml",
        "sessionId": session_id
    }

    response = requests.post(url, headers=headers)

    if response.status_code == 200:
        frappe.msgprint("Session Released")
        

