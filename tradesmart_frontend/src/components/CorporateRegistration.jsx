import React, { useState, useEffect } from "react";
import "./css/CorporateRegistration.css";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import dotenv from "dotenv";

function CorporateRegistration({ onAddAccount, userData }) {
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate(); // Initialize useNavigate

  //States to hold all the corporate registration form data
  const [corporateRegistrationData, setCorporateRegistrationData] = useState({
    company_name: "",
    account_number: "",
    authorized_email: "",
    authorized_mobile_number: "",
    board_minute: null,
    pan: null,
    registration_documentcompany_registercottage_industryothers: null,
    moa_memorandum_of_association: null,
    aoa_article_of_association: null,
    citizenship_certificates: null,
    tax_clearancerecent_fy: null,
    other_documentexim_code_and_so_on: null,
  });

  //Function to handle the states and changes in the form fields
  const handleDataChange = (e) => {
    const { name, value, checked, type, files } = e.target;

    setCorporateRegistrationData({
      ...corporateRegistrationData,
      [name]:
        type === "checkbox"
          ? checked
          : type === "file"
          ? files[0] || null
          : value,
    });
    console.log(corporateRegistrationData);
  };

  const uploadFile = async (file) => {
    const fileUploadFormData = new FormData();
    fileUploadFormData.append("file", file);
    fileUploadFormData.append("is_private", 0);

    const url = `http://192.168.10.3:8001/api/method/upload_file?nocache=${new Date().getTime()}`; // Prevent caching

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: "Bearer f8f1e1014a48b81:80cdf3e4ce12e94",
        },
        body: fileUploadFormData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Failed to upload file: ${response.status} ${errorText}`
        );
      }

      const fileData = await response.json();
      console.log("File uploaded successfully:", fileData); // Debugging log
      return fileData.message.file_url; // Return the file URL
    } catch (error) {
      console.error("Error uploading file:", error);
      throw error; // Re-throw the error for handling in the calling function
    }
  };

  //Function to handle the submit button
  const handleSubmit = async (e) => {
    e.preventDefault();

    const documentUrls = {};

    if (corporateRegistrationData.board_minute) {
      documentUrls.board_minute = await uploadFile(
        corporateRegistrationData.board_minute
      );
    } else {
      documentUrls.board_minute = null;
    }

    if (corporateRegistrationData.pan) {
      documentUrls.pan = await uploadFile(corporateRegistrationData.pan);
    } else {
      documentUrls.pan = null;
    }

    if (
      corporateRegistrationData.registration_documentcompany_registercottage_industryothers
    ) {
      documentUrls.registration_documentcompany_registercottage_industryothers =
        await uploadFile(
          corporateRegistrationData.registration_documentcompany_registercottage_industryothers
        );
    } else {
      documentUrls.registration_documentcompany_registercottage_industryothers =
        null;
    }

    if (corporateRegistrationData.moa_memorandum_of_association) {
      documentUrls.moa_memorandum_of_association = await uploadFile(
        corporateRegistrationData.moa_memorandum_of_association
      );
    } else {
      documentUrls.moa_memorandum_of_association = null;
    }

    if (corporateRegistrationData.aoa_article_of_association) {
      documentUrls.aoa_article_of_association = await uploadFile(
        corporateRegistrationData.aoa_article_of_association
      );
    } else {
      documentUrls.aoa_article_of_association = null;
    }

    if (corporateRegistrationData.citizenship_certificates) {
      documentUrls.citizenship_certificates = await uploadFile(
        corporateRegistrationData.citizenship_certificates
      );
    } else {
      documentUrls.citizenship_certificates = null;
    }

    if (corporateRegistrationData.tax_clearancerecent_fy) {
      documentUrls.tax_clearancerecent_fy = await uploadFile(
        corporateRegistrationData.tax_clearancerecent_fy
      );
    } else {
      documentUrls.tax_clearancerecent_fy = null;
    }

    if (corporateRegistrationData.other_documentexim_code_and_so_on) {
      documentUrls.other_documentexim_code_and_so_on = await uploadFile(
        corporateRegistrationData.other_documentexim_code_and_so_on
      );
    } else {
      documentUrls.other_documentexim_code_and_so_on = null;
    }

    //Actual data posting
    const create_corporate_url =
      "http://192.168.10.3/api/method/online_lc.api.create_corporate";
    const authorazationToken = import.meta.env.VITE_API_TOKEN;

    try {
      const response = await fetch(create_corporate_url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authorazationToken, // Add prefix if needed
        },
        body: JSON.stringify({
          data: {
            ...corporateRegistrationData,
            ...documentUrls,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text(); // Get the response text for debugging
        throw new Error(
          `Failed to submit the data: ${response.status} ${errorText}`
        );
      }

      const data = await response.json();
      console.log("Corporate account created:", data);

      navigate("/onlinelc/tradesmart/corporate", { replace: true });
    } catch (error) {
      console.error("Error submitting form:", error);
      setError(error.message);
    }
  };

  console.log("The user Data : ", userData);
  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="form-container">
          {/* Title Heading */}
          <h1 className="form-title">Corporate Registration</h1>

          {/* Subheading with Logo and Text */}
          <div className="form-subheading">
            <img src={Logo} alt="Global Logo" className="form-logo" />
            <h2 className="form-subheading-text">
              Welcome to Nepal ABC Bank Corporate Registration Form
            </h2>
          </div>

          {/* Horizontal Line */}
          <hr className="form-horizontal-line" />

          {/* First Set of Fields */}
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">Applicant Company Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="ABC Enterprises PVT LTD."
                name="company_name"
                value={corporateRegistrationData.company_name}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-field">
              <label className="form-label">Account Number</label>
              <input
                type="text"
                className="form-input"
                placeholder="0123000123"
                name="account_number"
                value={corporateRegistrationData.account_number}
                onChange={handleDataChange}
              />
            </div>
          </div>
          <div className="paragraph">
            <p>
              All requests, consents, approvals, authorizations,
              acknowledgements and other communications required or permitted
              under this transaction for execution of any LC and BG through
              Online Web Portal on compeny request shall be deemed to be given
              One Time Password (OTP) Code sent to authorised Mobile/Emall of
              company by Bank specified below. The username and passwords for
              web portal users shall sent to the OP of authorised mobile/Emall
              of company by bank.
            </p>
          </div>
          {/* Second Set of Fields */}
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">Authorized Mobile Number</label>
              <input
                type="text"
                className="form-input"
                placeholder="9800000000"
                name="authorized_mobile_number"
                value={corporateRegistrationData.authorized_mobile_number}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-field">
              <label className="form-label">Authorized Email</label>
              <input
                type="text"
                className="form-input"
                placeholder="abc@gmail.com"
                name="authorized_email"
                value={corporateRegistrationData.authorized_email}
                onChange={handleDataChange}
              />
            </div>
          </div>

          <div className="paragraph">
            <p>
              The company acknowledge that transaction conducted through the web
              portal as mentioned above through OTP Code sent to authorized
              mobile number of company shall constitute its legal, valid and
              binding obligations to the company.
            </p>
          </div>
          <div className="paragraph">
            <p>
              By executing this cocument, the signatory xertifies that the
              signatory is duly authorized to execute this document on behalf of
              the company which is substantiated by the board minute of the
              company.
            </p>
          </div>

          {/* Document Request Text */}
          <div className="form-document-request form-section-title">
            PLEASE PROVIDE THE BOARD MINUTE VERIFIED DOCUMENT.
          </div>

          {/* File Upload Fields */}
          <div className="form-document-submit">
            <div className="document-pair">
              <label className="form-label">Board Minute</label>
              <input
                type="file"
                className="form-file-upload"
                name="board_minute"
                accept=".pdf,.docx,.txt,.jpg"
                files={corporateRegistrationData.board_minute}
                onChange={handleDataChange}
              />
            </div>
            <div className="document-pair">
              <label className="form-label">PAN</label>
              <input
                type="file"
                className="form-file-upload"
                name="pan"
                files={corporateRegistrationData.pan}
                onChange={handleDataChange}
              />
            </div>
            <div className="document-pair">
              <label className="form-label">
                Registration Documaent (Company
                Register/Cottage/Industry/Others)
              </label>
              <input
                type="file"
                className="form-file-upload"
                name="registration_documentcompany_registercottage_industryothers"
                files={
                  corporateRegistrationData.registration_documentcompany_registercottage_industryothers
                }
                onChange={handleDataChange}
              />
            </div>
          </div>

          <div className="form-document-submit">
            <div className="document-pair">
              <label className="form-label">
                MOA (Memorandum of Association)
              </label>
              <input
                type="file"
                className="form-file-upload"
                name="moa_memorandum_of_association"
                files={corporateRegistrationData.moa_memorandum_of_association}
                onChange={handleDataChange}
              />
            </div>
            <div className="document-pair">
              <label className="form-label">AOA (Article of Association)</label>
              <input
                type="file"
                className="form-file-upload"
                name="aoa_article_of_association"
                files={corporateRegistrationData.aoa_article_of_association}
                onChange={handleDataChange}
              />
            </div>
            <div className="document-pair">
              <label className="form-label">Citizenship Certificate</label>
              <input
                type="file"
                className="form-file-upload"
                name="citizenship_certificates"
                files={corporateRegistrationData.citizenship_certificates}
                onChange={handleDataChange}
              />
            </div>
          </div>

          <div className="form-document-submit">
            <div className="document-pair">
              <label className="form-label">Tax Clearance(recent F/Y)</label>
              <input
                type="file"
                className="form-file-upload"
                name="tax_clearancerecent_fy"
                files={corporateRegistrationData.tax_clearancerecent_fy}
                onChange={handleDataChange}
              />
            </div>
            <div className="document-pair">
              <label className="form-label">
                Other Document(exim code and so on)
              </label>
              <input
                type="file"
                className="form-file-upload"
                name="other_documentexim_code_and_so_on"
                files={
                  corporateRegistrationData.other_documentexim_code_and_so_on
                }
                onChange={handleDataChange}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="form-buttons">
            <button className="form-button save-button">Save as Draft</button>
            <button className="form-button submit-button" type="submit">
              Submit
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

export default CorporateRegistration;
