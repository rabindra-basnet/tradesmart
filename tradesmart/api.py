import frappe
import requests
from frappe import _
from frappe import auth
from frappe.core.doctype.user.user import sign_up

@frappe.whitelist(allow_guest=True )
def login(usr, pwd):
    try:
        login_manager = frappe.auth.LoginManager()
        login_manager.authenticate(user=usr, pwd=pwd)
        login_manager.post_login()
    except frappe.exceptions.AuthenticationError:
        frappe.clear_messages()
        frappe.local.response["message"] = {
            "success_key":0,
            "message":"Authentication Error!"
        }

        return

    api_generate = generate_keys(frappe.session.user)
    user = frappe.get_doc('User', frappe.session.user)

    frappe.response["message"] = {
        "success_key":1,
        "message":"Authentication success",
        "sid":frappe.session.sid,
        "api_key":user.api_key,
        "api_secret":api_generate,
        "username":user.username,
        "email":user.email
    }

@frappe.whitelist(allow_guest=True)
def user_logout():
    """
    Log out the current user.
    :return: JSON response indicating success or failure.
    """
    try:
        # Clear session
        frappe.local.login_manager.logout()
        frappe.local.response["message"] = {
            "success": True,
            "message": "Logged out successfully."
        }
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Logout Error")
        frappe.local.response["message"] = {
            "success": False,
            "message": str(e)
        }

def generate_keys(user):
    user_details = frappe.get_doc('User', user)
    api_secret = frappe.generate_hash(length=15)

    if not user_details.api_key:
        api_key = frappe.generate_hash(length=15)
        user_details.api_key = api_key

    user_details.api_secret = api_secret
    user_details.save()

    return api_secret


@frappe.whitelist()
def get_logged_user_details():
    """
    Returns details of the currently logged-in user, including API key and other metadata.
    """
    try:
        user = frappe.session.user
        if not user or user == "Guest":
            return {"success": False, "message": _("No active user session")}

        # Fetch user details
        user_doc = frappe.get_doc("User", user)
        
        # Check if the API key exists for the user
        api_key = user_doc.api_key if hasattr(user_doc, "api_key") else None

        # You can also fetch other user metadata as needed
        user_data = {
            "username": user,
            "full_name": user_doc.full_name,
            "email": user_doc.email,
            "api_key": api_key,
        }

        return {"success": True, "data": user_data}

    except Exception as e:
        frappe.log_error(message=str(e), title="Error in get_logged_user_details")
        return {"success": False, "message": str(e)}


# SignUp API 
@frappe.whitelist(allow_guest=True )
def api_user_signup(email, full_name, redirect_to=None):
    try:
        sign_up(email, full_name, redirect_to)
        return {"status": "success", "message": "Signup successful. Check your email for verification."}
    except frappe.DuplicateEntryError:
        return {"status": "error", "message": "A user with this email already exists."}
    except Exception as e:
        return {"status": "error", "message": f"An error occurred: {str(e)}"}

# Create Corporate Data API 
# @frappe.whitelist()
# def create_corporate(data):
#     """
#     Create a Corporate document from the provided data and validate the API key.
    
#     Args:
#         data (dict): A dictionary containing the fields to create the Corporate document.
    
#     Returns:
#         dict: The created document or an error message.
#     """
#     try:
#         # Validate API key
#         api_key = frappe.request.headers.get("Authorization")
#         if not api_key:
#             return {
#                 "success": False,
#                 "message": _("Invalid or missing API key."),
#             }
        
#         # Parse the data
#         if isinstance(data, str):
#             data = frappe.parse_json(data)


#         # Create and insert the new Corporate document
#         doc = frappe.get_doc({
#             "doctype": "Corporate",
#             **data  # Spread the data fields into the document
#         })
#         doc.insert(ignore_permissions=True)

#         # Return the newly created document as a response
#         return {
#             "success": True,
#             "message": _("Corporate account created successfully."),
#             "data": doc.as_dict(),
#         }
#     except frappe.ValidationError as e:
#         return {
#             "success": False,
#             "message": _("Validation error: {0}").format(str(e)),
#         }
#     except Exception as e:
#         frappe.log_error(message=str(e), title="Error in create_corporate API")
#         return {
#             "success": False,
#             "message": _("An unexpected error occurred: {0}").format(str(e)),
#         }

@frappe.whitelist(allow_guest=True)
def create_corporate(data):
    """
    Create a Corporate document from the provided data and validate the API key.
    
    Args:
        data (dict): A dictionary containing the fields to create the Corporate document.
    
    Returns:
        dict: The created document or an error message.
    """
    try:
        # Validate API key
        api_key = frappe.request.headers.get("Authorization")
        if not api_key:
            return {
                "success": False,
                "message": _("Invalid or missing API key."),
            }
        
        # Check if the user is logged in
        if not frappe.session.user or frappe.session.user == "Guest":
            return {
                "success": False,
                "message": _("You must be logged in to create a Corporate document."),
            }

        # Parse the data
        if isinstance(data, str):
            data = frappe.parse_json(data)

        # Create and insert the new Corporate document
        doc = frappe.get_doc({
            "doctype": "Corporate",
            **data  # Spread the data fields into the document
        })
        doc.insert(ignore_permissions=False)  # Ensure permissions are checked

        # Return the newly created document as a response
        return {
            "success": True,
            "message": _("Corporate account created successfully."),
            "data": doc.as_dict(),
        }
    except frappe.ValidationError as e:
        return {
            "success": False,
            "message": _("Validation error: {0}").format(str(e)),
        }
    except Exception as e:
        frappe.log_error(message=str(e), title="Error in create_corporate API")
        return {
            "success": False,
            "message": _("An unexpected error occurred: {0}").format(str(e)),
        }
    
# Get the Corporate Resgistered Data 
@frappe.whitelist(allow_guest=True)
def fetch_corporate_data(owner, limit=100):
    """
    Fetch corporate data filtered by owner.
    :param owner: The owner of the Corporate documents.
    :param limit: Limit the number of records (default is 50).
    :return: List of Corporate records as a JSON response.
    """
    try:
        # Fetch data from the Corporate doctype
        data = frappe.get_all(
            "Corporate",
            fields=["*"],  # Fetch all fields
            filters={"owner": owner},
            limit_page_length=limit,
            order_by="name asc",
        )

        return {"success": True, "data": data}
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Fetch Corporate Data Error")
        return {"success": False, "message": str(e)}
    
    
# Create LC DATA API 
@frappe.whitelist(allow_guest=True)
def create_lc(data):
    """
    Create a Letter of Credit document from the provided data and validate the API key.
    
    Args:
        data (dict): A dictionary containing the fields to create the Letter of Credit document.
    
    Returns:
        dict: The created document or an error message.
    """
    try:
        # Validate API key
        api_key = frappe.request.headers.get("Authorization")
        if not api_key:
            return {
                "success": False,
                "message": _("Invalid or missing API key."),
            }

        # Parse the data
        if isinstance(data, str):
            data = frappe.parse_json(data)

        # Create and insert the new Corporate document
        doc = frappe.get_doc({
            "doctype": "Letter of Credit",
            **data  # Spread the data fields into the document
        })
        doc.insert(ignore_permissions=True)

        # Return the newly created document as a response
        return {
            "success": True,
            "message": _("Letter of Credit account created successfully."),
            "data": doc.as_dict(),
        }
    except frappe.ValidationError as e:
        return {
            "success": False,
            "message": _("Validation error: {0}").format(str(e)),
        }
    except Exception as e:
        frappe.log_error(message=str(e), title="Error in create_lc API")
        return {
            "success": False,
            "message": _("An unexpected error occurred: {0}").format(str(e)),
        }

# Get the LC REGISTERED Data 
@frappe.whitelist(allow_guest=True)
def fetch_lc_data(owner, limit=100):
    """
    Fetch lc data filtered by owner.
    :param owner: The owner of the Letter of Credit documents.
    :param limit: Limit the number of records (default is 50).
    :return: List of Letter of Credit records as a JSON response.
    """
    try:
        # Fetch data from the Corporate doctype
        data = frappe.get_all(
            "Letter of Credit",
            fields=["*"],  # Fetch all fields
            filters={"owner": owner},
            limit_page_length=limit,
            order_by="name desc",
        )

        return {"success": True, "data": data}
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Fetch Letter of credit Data Error")
        return {"success": False, "message": str(e)}
    
# Create BANK GUARANTEE API 
@frappe.whitelist(allow_guest=True)
def create_bg(data):
    """
    Create a bankguarantee document from the provided data and validate the API key. 
    Args:
        data (dict): A dictionary containing the fields to create the Bank Guarantee document.
    
    Returns:
        dict: The created document or an error message.
    """
    try:
        # Validate API key
        api_key = frappe.request.headers.get("Authorization")
        if not api_key:
            return {
                "success": False,
                "message": _("Invalid or missing API key."),
            }

        # Parse the data
        if isinstance(data, str):
            data = frappe.parse_json(data)

        # Create and insert the new Corporate document
        doc = frappe.get_doc({
            "doctype": "Bank Guarantee Updated",
            **data  # Spread the data fields into the document
        })
        doc.insert(ignore_permissions=True)

        # Return the newly created document as a response
        return {
            "success": True,
            "message": _("Bank Guarantee account created successfully."),
            "data": doc.as_dict(),
        }
    except frappe.ValidationError as e:
        return {
            "success": False,
            "message": _("Validation error: {0}").format(str(e)),
        }
    except Exception as e:
        frappe.log_error(message=str(e), title="Error in create_bankguarantee API")
        return {
            "success": False,
            "message": _("An unexpected error occurred: {0}").format(str(e)),
        }

# Get the BANK  Data 
# @frappe.whitelist(allow_guest=True)
# def fetch_bg_data(owner, limit=100):
#     """
#     Fetch Bank Guarantee data filtered by owner.
#     :param owner: The owner of the Bank Guarantee documents.
#     :param limit: Limit the number of records (default is 50).
#     :return: List of Bank Guarantee records as a JSON response.
#     """
#     try:
#         # Fetch data from the Corporate doctype
#         data = frappe.get_all(
#             "Bank Guarantee",
#             fields=["*"],  # Fetch all fields
#             filters={"owner": owner},
#             limit_page_length=limit,
#             order_by="name DESC",
#         )

#         return {"success": True, "data": data}
#     except Exception as e:
#         frappe.log_error(frappe.get_traceback(), "Fetch Bank Guarantee Data Error")
#         return {"success": False, "message": str(e)}

@frappe.whitelist(allow_guest=True)
def fetch_bg_data(owner, limit=100):
    """
    Fetch Bank Guarantee data filtered by owner, including all associated child table data.
    :param owner: The owner of the Bank Guarantee documents.
    :param limit: Limit the number of records (default is 100).
    :return: List of Bank Guarantee records with all child table data as a JSON response.
    """
    try:
        # Fetch parent data from the Bank Guarantee doctype
        data = frappe.get_all(
            "Bank Guarantee",
            fields=["*"],  # Fetch all fields for the parent
            filters={"owner": owner},
            limit_page_length=limit,
            order_by="name DESC",
        )

        # Get meta-data for the "Bank Guarantee" doctype to identify all child tables
        bg_meta = frappe.get_meta("Bank Guarantee")

        # Loop through parent records to fetch child table data
        for record in data:
            # Iterate over all child table fieldnames
            for table_field in bg_meta.get_table_fields():
                # Fetch child table data for each child table field
                child_table_data = frappe.get_all(
                    table_field.options,  # The linked child table's doctype
                    fields=["*"],  # Fetch all fields from the child table
                    filters={"parent": record["name"]},  # Use parent field to link data
                    order_by="idx ASC",  # Order by index for proper sequencing
                )
                # Add the child table data to the parent record
                record[table_field.fieldname] = child_table_data

        return {"success": True, "data": data}
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Fetch Bank Guarantee Data Error")
        return {"success": False, "message": str(e)}


@frappe.whitelist(allow_guest=True)
def fetch_co_onboarding_data(owner, limit=100):
    """
    Fetch Bank Guarantee data filtered by owner.
    :param owner: The owner of the Bank Guarantee documents.
    :param limit: Limit the number of records (default is 50).
    :return: List of Bank Guarantee records as a JSON response.
    """
    try:
        # Fetch data from the Corporate doctype
        data = frappe.get_all(
            "Corporate Onboarding Accounts",
            fields=["*"],  # Fetch all fields
            filters={"owner": owner},
            limit_page_length=limit,
            order_by="name DESC",
        )

        return {"success": True, "data": data}
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Fetch Bank Guarantee Data Error")
        return {"success": False, "message": str(e)}

@frappe.whitelist(allow_guest=True)
def fetch_sme_data(owner, limit=100):
    """
    Fetch Bank Guarantee data filtered by owner.
    :param owner: The owner of the Bank Guarantee documents.
    :param limit: Limit the number of records (default is 50).
    :return: List of Bank Guarantee records as a JSON response.
    """
    try:
        # Fetch data from the Corporate doctype
        data = frappe.get_all(
            "SME",
            fields=["*"],  # Fetch all fields
            filters={"owner": owner},
            limit_page_length=limit,
            order_by="name DESC",
        )

        return {"success": True, "data": data}
        # print(data)
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Fetch Bank Guarantee Data Error")
        return {"success": False, "message": str(e)}

# @frappe.whitelist(allow_guest=True)
# def fetch_retail_table_data(limit=100):
#     """
#     Fetch Bank Guarantee data filtered by owner.
#     :param owner: The owner of the Bank Guarantee documents.
#     :param limit: Limit the number of records (default is 50).
#     :return: List of Bank Guarantee records as a JSON response.
#     """
#     try:
#         # Fetch data from the Corporate doctype
#         data = frappe.get_all(
#             "Retail Loan",
#             fields=["*"],  # Fetch all fields
#             limit_page_length=limit,
#             order_by="name DESC",
#         )

#         return {"success": True, "data": data}
#     except Exception as e:
#         frappe.log_error(frappe.get_traceback(), "Fetch Bank Guarantee Data Error")
#         return {"success": False, "message": str(e)}

@frappe.whitelist(allow_guest=True)
def fetch_retail_table_data(limit=100):
    """
    Fetch Retail Loan Product Table data linked to the Retail Loan doctype.
    :param limit: Limit the number of records (default is 100).
    :return: List of child table records as a JSON response.
    """
    try:
        # Fetch child table data linked to the parent doctype
        data = frappe.db.sql(
            """
            SELECT 
                child_table.*
            FROM 
                `tabRetail Loan Product Table` AS child_table
            JOIN 
                `tabRetail Loan` AS parent_table
            ON 
                child_table.parent = parent_table.name
            ORDER BY 
                parent_table.name DESC
            LIMIT %s
            """,
            (limit,),
            as_dict=True
        )

        return {"success": True, "data": data}
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Fetch Retail Loan Product Table Data Error")
        return {"success": False, "message": str(e)}



@frappe.whitelist()
def get_file_metadata(file_name):
    if not file_name:
        frappe.throw("File ID is required")

    file_doc = frappe.get_doc("File", file_name)
    if file_doc:
        return {
            "file_url": file_doc.file_url,
            "file_name": file_doc.file_name,
        }
    else:
        frappe.throw("File not found")
