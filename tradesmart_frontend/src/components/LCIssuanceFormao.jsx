import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import DocumentRequiredLC from "./DocumentRequiredLC";
import AIFileUpload from "./AIFileUpload";
import { useLocation } from "react-router-dom";

const LCIssuanceForm = ({ onAddLcIssuance }) => {
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);

  const navigate = useNavigate(); // Initialize useNavigate

  const [lcFormData, setLcFormData] = useState({
    // Nature of LC
    name: "",
    custom_nature_of_lc: "",
    form_of_documentary_credits:"", // Default as empty string
    // CIF Section
    cif_id: "", // Default as empty string
    // Applicant Details
    applicant_name: "", // Default as empty string
    postal_code: "", // Default as empty string
    exim_code: "", // Default as empty string
    account_number: "", // Default as empty string
    phone: "", // Default as empty string
    pan_no: "", // Default as empty string
    applicant_address: "", // Default as empty string
    applicant_email: "", // Default as empty string
    channel: "", // Default as empty string

    // Beneficiary Details
    beneficiary_name: "", // Default as empty string
    beneficiary_address_1: "", // Default as empty string
    email: "", // Default as empty string
    custom_acc_number: "", // Default as empty string
    custom_pan_card: "", // Default as empty string
    country: "", // Default as empty string
    custom_street: "", // Default as empty string
    custom_mobile_code: "", // Default as empty string
    custom_swift_code: "", // Default as empty string
    custom_province: "", // Default as empty string
    custom_postal: "", // Default as empty string
    phone_number: "", // Default as empty string
    custom_bank_name: "", // Default as empty string

    // Mode of Transmission
    custom_by_tele_transmission: false, // Default as false

    // Currency and Amount
    custom_currency: "", // Default as empty string
    custom_amount: 0, // Default as 0

    // Tolerance
    custom_type: "", // Default as empty string
    custom_percentage: 0, // Default as 0

    // Incoterm
    custom_incoterm: "", // Default as empty string
    custom_types: "", // Default as empty string
    custom_delivery_terms: "", // Default as empty string
    custom_named_place: "", // Default as empty string

    // Tenue/Payment Terms
    custom_sight: false, // Default as false
    custom_usance: false, // Default as false
    custom_mixed_payment: false, // Default as false
    custom_differed_payment: false, // Default as false
    custom_payment_details: "", // Default as empty string

    // Negotiating Bank
    custom_negotiating_bank: "", // Default as empty string

    // Partial Shipment
    custom_allowed: false, // Default as false
    custom_not_allowed: false, // Default as false

    // Custom Port of Departure/Loading
    custom_airport_of_departure: "", // Default as empty string

    // Place of Final Destination
    custom_place_of_delivery: "", // Default as empty string

    // Transshipment
    custom_allow: false, // Default as false
    custom_now_allow: false, // Default as false

    custom_by: "", // Default as empty string

    // Shipment From
    custom_ship: "", // Default as empty string

    // Port of Discharge / Airport of Destination
    custom_airport_of_destination: "", // Default as empty string

    // Custom Entry Point In Nepal
    custom_custom_entry: "", // Default as empty string
    custom_if_other_specific: "", // Default as empty string

    // Expiry / Shipment Details
    custom_latest_date_of_shipment: "", // Default as empty string
    custom_exipry_date: "", // Default as empty string
    custom_document_presentation_period: "", // Default as empty string
    custom_place_of_expiry: "", // Default as empty string

    // TT Reimbursement
    custom_reim_allow: false, // Default as false
    custom_reim_not_allow: false, // Default as false

    // Confirmation Status
    custom_without: false, // Default as false
    custom_may_add: false, // Default as false
    custom_add: false, // Default as false

    // Charges ( Only if add or may add)
    custom_applicant: false, // Default as false
    custom_beneficiary: false, // Default as false

    // Bank charges inside Nepal
    custom_appli: false, // Default as false
    custom_bene: false, // Default as false

    // Outside Nepal
    custom_app: false, // Default as false
    custom_ben: false, // Default as false
    custom_othr: false, // Default as false

    // Description, Specification and Quantity of Goods and Services
    custom_desc: "",
    custom_as_per_invoice_number: "", // Default as empty string
    custom_hs_code: "", // Default as empty string
    custom_dated: "", // Default as empty string
    custom_selected_code: "", // Default as empty string
    custom__master_goods: "", // Default as empty string
    custom_quantity: 0, // Default as 0
    custom_cd: "", // Default as empty string
    custom_rate: 0, // Default as 0

    // Custom Authorized To Debit Our Account
    custom_account_no: "", // Default as empty string

    // Document Required
    custom_description: "",

    // Custom Documents
    custom_perinv: null, // Default as false
    custom_bibini: null, // Default as false

    // Custom Advising Bank Details
    custom_advisingbank: "", // Default as empty string
  });

  //Handling the edit and reuse feature
  const location = useLocation();
  const editLcRowData = location.state?.editLcRowData || null;
  const reuseLcRowData = location.state?.reuseLcRowData || null;

  useEffect(() => {
    if (editLcRowData) {
      setLcFormData({
        ...lcFormData,
        ...editLcRowData,
      });
    }
    if (reuseLcRowData) {
      setLcFormData({
        ...lcFormData,
        ...reuseLcRowData,
      });
    }
  }, [editLcRowData, reuseLcRowData]); // Dependency: Runs when editLcRowData changes

  //Document Required Description
  const handleDocumentRequiredDescription = (desc) => {
    setLcFormData({
      ...lcFormData,
      custom_description: desc,
    });
    console.log("Received data from child:", desc);
  };

  //Handling the changes of states of all the values from the form
  const handleDataChange = (e) => {
    const { name, value, checked, type, files } = e.target;

    //Handling the states of all checkbox buttons
    const exclusivityMap = {
      // Tenue/Payment Terms
      custom_sight: [
        "custom_usance",
        "custom_mixed_payment",
        "custom_differed_payment",
      ],
      custom_usance: [
        "custom_sight",
        "custom_mixed_payment",
        "custom_differed_payment",
      ],

      custom_mixed_payment: [
        "custom_sight",
        "custom_usance",
        "custom_differed_payment",
      ],
      custom_differed_payment: [
        "custom_sight",
        "custom_usance",
        "custom_mixed_payment",
      ],

      // Partial Shipment
      custom_allowed: ["custom_not_allowed"],
      custom_not_allowed: ["custom_allowed"],

      // Transshipment
      custom_allow: ["custom_now_allow"],
      custom_now_allow: ["custom_allow"],

      // TT Reimbursement
      custom_reim_allow: ["custom_reim_not_allow"],
      custom_reim_not_allow: ["custom_reim_allow"],

      // Confirmation Status
      custom_without: ["custom_may_add", "custom_add"],
      custom_may_add: ["custom_without", "custom_add"],
      custom_add: ["custom_without", "custom_may_add"],

      // Charges
      custom_applicant: ["custom_beneficiary"],
      custom_beneficiary: ["custom_applicant"],

      // Bank charges inside Nepal
      custom_appli: ["custom_bene"],
      custom_bene: ["custom_appli"],

      // Outside Nepal
      custom_app: ["custom_ben", "custom_othr"],
      custom_ben: ["custom_app", "custom_othr"],
      custom_othr: ["custom_app", "custom_ben"],
    };

    setLcFormData((prevState) => {
      const updatedLcFormData = {
        ...prevState,
        [name]:
          type === "checkbox"
            ? checked
            : type === "file"
            ? files[0] // Convert FileList to a standard array
            : value,
      };

      // Handle exclusivity
      if (exclusivityMap[name]) {
        exclusivityMap[name].forEach((field) => {
          updatedLcFormData[field] = false; // Deselect exclusive counterpart(s)
        });
      }

      console.log(updatedLcFormData);
      return updatedLcFormData;
    });
  };

  //Handling the AI file submit and response
  const [aiResponseData, setAiResponseData] = useState({});
  const handleAIFileUpload = (aiResponse) => {
    setFile(aiResponse);
    setAiResponseData(aiResponse);
    console.log("This is the response of Ai : ", aiResponse);
    const responseFromAi = {
      applicant_name: aiResponse.lc_form_data.Applicant.Name || "", // Default as empty string
      postal_code: aiResponse.lc_form_data.Applicant.PostalCode || "", // Default as empty string
      exim_code: "", // Default as empty string
      applicant_account_number: "", // Default as empty string
      phone: aiResponse.lc_form_data.Applicant.ContactNumber || "", // Default as empty string
      pan_no: aiResponse.lc_form_data.Applicant.PAN || "", // Default as empty string
      applicant_address: aiResponse.lc_form_data.Applicant.Address || "", // Default as empty string
      applicant_email: aiResponse.lc_form_data.Applicant.Email || "", // Default as empty string
      channel: "", // Default as empty string

      //beneficiaryData
      beneficiary_name: aiResponse.lc_form_data.Beneficiary.Name || "",
      country: aiResponse.lc_form_data.Beneficiary.Country || "",
      beneficiary_address_1: aiResponse.lc_form_data.Beneficiary.Address || "",
      phone_number: aiResponse.lc_form_data.Beneficiary.PhoneNumber || "",
      email: aiResponse.lc_form_data.Beneficiary.Email || "",

      // Currency and Amount
      custom_currency: aiResponse.lc_form_data.CurrencyCode, // Default as empty string
      custom_amount: aiResponse.lc_form_data.TotalAmount, // Default as 0

      // Negotiating Bank
      custom_negotiating_bank: aiResponse.lc_form_data.AvailableWith.BankName, // Default as empty string
      custom_by: aiResponse.lc_form_data.By, // Default as empty string

      // Description, Specification and Quantity of Goods and Services
      custom_desc: aiResponse.lc_form_data.DescriptionOfGoods,
      custom_as_per_invoice_number: aiResponse.lc_form_data.PINumber, // Default as empty string
    };
    console.log("The updated Data: ", responseFromAi);
    setLcFormData({
      ...lcFormData,
      ...responseFromAi,
    });
  };

  //Handle Submit Hai
  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editLcRowData
      ? `http://192.168.10.3:8001/api/resource/Letter of Credit/${editLcRowData.name}`
      : "http://192.168.10.3:8001/api/resource/Letter of Credit";

    try {
      const response = await fetch(url, {
        method: editLcRowData ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer f22c7e0d8ad50b0:e2c72513b7e429e`, // Add prefix if needed
          credentials: "omit",
        },
        body: JSON.stringify(lcFormData),
      });

      if (!response.ok) {
        const errorText = await response.text(); // Get the response text for debugging
        throw new Error(
          `Failed to submit the data: ${response.status} ${errorText}`
        );
      }

      const data = await response.json();
      console.log("LC Form created:", data);

      navigate("/tradesmart_frontend/tradesmart/lc-issuance", { replace: true });
    } catch (error) {
      console.error("Error submitting form:", error);
      setError(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-container">
        {/* Form Title Section  */}
        <div className="form-title">
          {/* Title Heading */}
          <h1 className="form-heading">LC FORM DECENTRALIZED</h1>
          {/* Subheading with Logo and Text */}
          <div className="form-sub-heading">
            <img src={Logo} alt="Global Logo" className="w-12 h-12" />
            <h2>Welcome to Nepal ABC Bank LC Form</h2>
          </div>
        </div>
        {/* Horizontal Line */}
        <hr className="horizontal-line" />

        {/* AI File Upload Section  */}
        <div className="form-section">
          <AIFileUpload onFileUpload={handleAIFileUpload} />
        </div>

        {/* Nature of LC */}
        <div className="form-section">
          {/* Section Title */}
          <h3 className="form-section-title">NATURE OF LC</h3>

          {/* Section Content  */}
          <div className="form-section-content-container">
            <div className="form-section-content">
              <label className="form-label">NATURE OF LC
                <span className="ml-1 text-red-500">*</span>
              </label>
              <select
                class="form-select"
                name="custom_nature_of_lc"
                value={lcFormData.custom_nature_of_lc}
                onChange={handleDataChange}
                required
              >
                <option value="" disabled>
                  Select Nature of LC
                </option>
                <option value="Import LC">Import LC</option>
                <option value="Export LC">Export LC</option>
              </select>
            </div>
            <div className="form-section-content">
              <label className="form-label">Form of Documentary Credit 
                <span className="ml-1 text-red-500">*</span>
              </label>
              <select
                class="form-select"
                name="form_of_documentary_credits"
                value={lcFormData.form_of_documentary_credits}
                onChange={handleDataChange}
                required
              >
                <option value="" disabled>
                  Select
                </option>
                <option value="Irrevocable">Irrevocable</option>
                <option value="Revocable">Revocable</option>
              </select>
            </div>
            <div className="form-section-content">
              {/* <div>
                <label
                  htmlFor="document"
                  style={{ display: "block", marginBottom: "8px" }}
                >
                  Add Document:
                </label>
                <input
                  type="file"
                  id="document"
                  className="form-file-upload-btn"
                  name="document"
                  // accept=".pdf,.docx,.txt"
                  onChange={handleFileChange}
                  style={{ marginBottom: "16px" }}
                />
              </div>
              <button
                onClick={handleDocumentSubmit}
                className="form-button submit-button"
                style={{ padding: "8px 16px", cursor: "pointer" }}
              >
                Submit
              </button> */}
            </div>
          </div>
        </div>

        {/* Applicant Name and Address */}
        <div className="form-section">
          <h3 className="form-section-title">APPLICANT NAME AND ADDRESS</h3>
          <div className="form-section-content-container">
            <div className="form-section-content">
              <label className="form-label">
                NAME
                 <span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Applicant Name"
                name="applicant_name"
                value={lcFormData.applicant_name}
                onChange={handleDataChange}
                required
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">ADDRESS</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Address"
                name="applicant_address"
                value={lcFormData.applicant_address}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">ACCOUNT NUMBER
              <span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Account Number"
                name="applicant_account_number"
                value={lcFormData.applicant_account_number}
                onChange={handleDataChange}
                required
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">POSTAL CODE</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Postal Code"
                name="postal_code"
                value={lcFormData.postal_code}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">EMAIL</label>
              <input
                type="email"
                className="form-input"
                placeholder="abc@email.com"
                name="applicant_email"
                value={lcFormData.applicant_email}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">PAN NUMBER</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter PAN Number"
                name="pan_no"
                value={lcFormData.pan_no}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">EXIM CODE</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter EXIM Code"
                name="exim_code"
                value={lcFormData.exim_code}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">PHONE (+977)  
                <span className="ml-1 text-red-500">*</span>
                </label>
              <input
                type="tel"
                className="form-input"
                placeholder="+977"
                name="phone"
                value={lcFormData.phone}
                onChange={handleDataChange}
                required
              />
            </div>
          </div>
        </div>

        {/* Beneficiary Name and Address */}
        <div className="form-section">
          <h3 className="form-section-title">BENEFICIARY NAME AND ADDRESS</h3>

          <div className="form-section-content-container">
            <div className="form-section-content">
              <label className="form-label">NAME
              <span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Beneficiary Name"
                name="beneficiary_name"
                value={lcFormData.beneficiary_name}
                onChange={handleDataChange}
                required
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">COUNTRY</label>
              <select
                className="form-select"
                name="country"
                value={lcFormData.country}
                onChange={handleDataChange}
              >
                <option value="" disabled>
                  Select Country
                </option>
                <option value="nepal">Nepal</option>
                <option value="india">India</option>
                <option value="Singapore">Singapore</option>
              </select>
            </div>
            <div className="form-section-content">
              <label className="form-label">ADDRESS</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Beneficiary Address"
                name="beneficiary_address_1"
                value={lcFormData.beneficiary_address_1}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">PHONE</label>
              <input
                type="tel"
                className="form-input"
                placeholder="With Country Code +977"
                name="phone_number"
                value={lcFormData.phone_number}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">EMAIL</label>
              <input
                type="email"
                className="form-input"
                placeholder="abc@email.com"
                name="email"
                value={lcFormData.email}
                onChange={handleDataChange}
              />
            </div>
          </div>
        </div>

        {/* Mode of Transmission, Currency, Tolerance */}
        <div className="form-section-wrapper">
          {/* Mode of Transmission Section */}
          <div className="form-section">
            <h3 className="form-section-title">MODE OF TRANSMISSION</h3>

            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Mode of Transmission</label>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    id="teleTransmission"
                    name="custom_by_tele_transmission"
                    value={lcFormData.custom_by_tele_transmission}
                    onChange={handleDataChange}
                  />
                  <label
                    className="form-label"
                    htmlFor="teleTransmission"
                    style={{ padding: "1rem", margin: "0px" }}
                  >
                    BY TELE TRANSMISSION
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Currency Section */}
          <div className="form-section">
            <div className="title-section">
              <h3 className="form-section-title">CURRENCY AND AMOUNT</h3>
            </div>

            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">CURRENCY</label>
                <select
                  className="form-select"
                  value={lcFormData.custom_currency}
                  name="custom_currency"
                  onChange={handleDataChange}
                >
                  <option value="" disabled>
                    Select Currency
                  </option>
                  <option value="usd">USD</option>
                  <option value="npr">NPR</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label">AMOUNT</label>
                <input
                  type="text"
                  className="form-input"
                  value={lcFormData.custom_amount}
                  name="custom_amount"
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>

          {/* Tolerance Section */}
          <div className="form-section">
            <div className="title-section">
              <h3 className="form-section-title">TOLERANCE</h3>
            </div>

            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">TYPE</label>
                <select
                  className="form-select"
                  value={lcFormData.custom_type}
                  name="custom_type"
                  onChange={handleDataChange}
                >
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="PLUS OR MINUS">PLUS OR MINUS</option>
                  <option value="PLUS">PLUS</option>
                  <option value="MINUS">MINUS</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label">PERCENTAGE</label>
                <input
                  type="text"
                  className="form-input"
                  name="custom_percentage"
                  value={lcFormData.custom_percentage}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Incoterms */}
        <div className="form-section">
          <div className="title-section">
            <h3 className="form-section-title">INCOTERMS</h3>
          </div>

          <div className="form-section-content-container">
            <div className="form-section-content">
              <label className="form-label">TYPE</label>
              <select
                className="form-select"
                name="custom_incoterm"
                value={lcFormData.custom_incoterm}
                onChange={handleDataChange}
              >
                <option value="" disabled>
                  Select Type
                </option>
                {/* Incoterms for Any Mode of Transport */}
                <option value="exw">EXW</option>
                <option value="fca">FCA</option>
                <option value="cpt">CPT</option>
                <option value="cip">CIP</option>
                <option value="dap">DAP</option>
                <option value="dpu">DPU</option>
                <option value="ddp">DDP</option>

                {/* Incoterms for Sea and Inland Waterway Transport */}
                <option value="fas">FAS</option>
                <option value="fob">FOB</option>
                <option value="cfr">CFR</option>
                <option value="cif">CIF</option>
              </select>
            </div>
            <div className="form-section-content">
              <label className="form-label">NAMED PLACE</label>
              <input
                className="form-input"
                type="text"
                name="custom_named_place"
                value={lcFormData.custom_named_place}
                onChange={handleDataChange}
              />
            </div>
          </div>
        </div>

        {/* Tenure/Payment Terms */}
        <div className="form-section">
          <div className="title-section">
            <h3 className="form-section-title">TENURE/PAYMENT TERMS</h3>
          </div>

          <div className="form-section-content-container-single">
            <div className="form-checkbox-group">
              <input
                type="checkbox"
                id="tenure"
                name="custom_sight"
                checked={lcFormData.custom_sight}
                onChange={handleDataChange}
              />
              <label className="form-label">SIGHT</label>

              <input
                type="checkbox"
                id="usance"
                name="custom_usance"
                checked={lcFormData.custom_usance}
                onChange={handleDataChange}
              />
              <label className="form-label">USANCE</label>
            </div>

            <div className="form-checkbox-group">
              <input
                type="checkbox"
                id="mixedPayment"
                name="custom_mixed_payment"
                checked={lcFormData.custom_mixed_payment}
                onChange={handleDataChange}
              />
              <label className="form-label">MIXED PAYMENT</label>
              <input
                type="checkbox"
                id="deferredPayment"
                name="custom_differed_payment"
                checked={lcFormData.custom_differed_payment}
                onChange={handleDataChange}
              />
              <label className="form-label">DEFERRED PAYMENT</label>
            </div>

            <div className="form-section-content">
              <label className="form-label">OTHER PAYMENT DETAILS</label>
              <input
                type="text"
                className="form-input"
                name="custom_payment_details"
                value={lcFormData.custom_payment_details}
                onChange={handleDataChange}
              />
            </div>
          </div>
        </div>

        {/* Credit Available with Negociating Bank */}
        <div className="form-section">
          <h3 className="form-section-title">
            CREDIT AVAILABLE WITH / NEGOTIATING BANK
          </h3>

          <div className="form-section-content-container">
            <div className="form-section-content">
              <label className="form-label">
                CREDIT AVAILABLE WITH / NEGOTIATING BANK
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Negotiating Bank"
                name="custom_negotiating_bank"
                value={lcFormData.custom_negotiating_bank}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">BY</label>
              <select
                className="form-select"
                value={lcFormData.custom_by}
                name="custom_by"
                onChange={handleDataChange}
              >
                <option value="NEGOTIATION">NEGOTIATION</option>
                <option value="Acceptance">ACCEPTANCE</option>
                <option value="DEF PAYMENT">DEF PAYMENT</option>
                <option value="MIXED PAYMENT">MIXED PAYMENT</option>
                <option value="PAYMENT">PAYMENT</option>
              </select>
            </div>
          </div>
        </div>

        {/* Partial Shipment, Transshipment, Shipment From */}
        <div className="form-section-wrapper">
          {/* Partial Shipment Section */}
          <div className="form-section">
            <h3 className="form-section-title">PARTIAL SHIPMENT</h3>

            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">PARTIAL SHIPMENT</label>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    id="partialShipmentAllowed"
                    name="custom_allowed"
                    checked={lcFormData.custom_allowed}
                    onChange={handleDataChange}
                  />
                  <label
                    htmlFor="partialShipmentAllowed"
                    className="form-label"
                  >
                    ALLOWED
                  </label>
                </div>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    id="partialShipmentNotAllowed"
                    name="custom_not_allowed"
                    checked={lcFormData.custom_not_allowed}
                    onChange={handleDataChange}
                  />
                  <label
                    htmlFor="partialShipmentNotAllowed"
                    className="form-label"
                  >
                    NOT ALLOWED
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Transshipment Section */}
          <div className="form-section">
            <div className="title-section">
              <h3 className="form-section-title">TRANSSHIPMENT</h3>
            </div>

            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">TRANSSHIPMENT</label>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    id="transshipmentAllowed"
                    name="custom_allow"
                    checked={lcFormData.custom_allow}
                    onChange={handleDataChange}
                  />
                  <label htmlFor="transshipmentAllowed" className="form-label">
                    ALLOWED
                  </label>
                </div>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    id="transshipmentNotAllowed"
                    name="custom_now_allow"
                    checked={lcFormData.custom_now_allow}
                    onChange={handleDataChange}
                  />
                  <label
                    htmlFor="transshipmentNotAllowed"
                    className="form-label"
                  >
                    NOT ALLOWED
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Shipment Form Section */}
          <div className="form-section">
            <h3 className="form-section-title">SHIPMENT FROM</h3>
            <div className="form-section-content-container-single">
              <div className="form-section-content">
                <label className="form-label">
                  SHIPMENT FROM / PLACE OF TAKING CHARGE / DISPATCH FROM / PLACE
                  OF RECEIPT
                </label>
                <input
                  type="text"
                  placeholder="Shipment Form/Place of Taking in Charge/Dispatch from/Place of Receipt"
                  className="form-input"
                  name="custom_ship"
                  value={lcFormData.custom_ship}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Port of Loading, Port of Discharge */}
        <div className="form-section-wrapper-two">
          {/* Port of Loading Section */}
          <div className="form-section">
            <h3 className="form-section-title">
              PORT OF LOADING / AIRPORT OF DEPARTURE
            </h3>
            <div className="form-section-content-container-single">
              <div className="form-section-content">
                <label className="form-label">PORT OF LOADING</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter Port of Loading"
                  name="custom_airport_of_departure"
                  value={lcFormData.custom_airport_of_departure}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>

          {/* Port of Discharge Section */}
          <div className="form-section">
            <h3 className="form-section-title">
              PORT OF DISCHARGE / AIRPORT OF DESTINATION
            </h3>
            <div className="form-section-content-container-single">
              <div className="form-section-content">
                <label className="form-label">PORT OF DISCHARGE</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter Port of Discharge"
                  name="custom_airport_of_destination"
                  value={lcFormData.custom_airport_of_destination}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Expiry/Shipment Details */}
        <div className="form-section">
          <h3 className="form-section-title">EXPIRY / SHIPMENT DETAILS</h3>
          <div className="form-section-content-container">
            {/* Latest Date of Shipment Field */}
            <div className="form-section-content">
              <label className="form-label">LATEST DATE OF SHIPMENT</label>
              <input
                type="date"
                className="form-input"
                name="custom_latest_date_of_shipment"
                value={lcFormData.custom_latest_date_of_shipment}
                onChange={handleDataChange}
              />
            </div>

            {/* Expiry Date Field */}
            <div className="form-section-content">
              <label className="form-label">EXPIRY DATE</label>
              <input
                type="date"
                className="form-input"
                name="custom_exipry_date"
                value={lcFormData.custom_exipry_date}
                onChange={handleDataChange}
              />
            </div>

            {/* Document Presentation Period Field */}
            <div className="form-section-content">
              <label className="form-label">DOCUMENT PRESENTATION PERIOD</label>
              <input
                type="text"
                className="form-input"
                placeholder="Presentation Period"
                value={lcFormData.custom_document_presentation_period}
                name="custom_document_presentation_period"
                onChange={handleDataChange}
              />
            </div>

            {/* Place of Expiry Field */}
            <div className="form-section-content">
              <label className="form-label">PLACE OF EXPIRY</label>
              <input
                type="text"
                className="form-input"
                placeholder="Place of Expiry"
                name="custom_place_of_expiry"
                value={lcFormData.custom_place_of_expiry}
                onChange={handleDataChange}
              />
            </div>
          </div>
        </div>

        {/* TT Reimbursement, Confirmation Status, Bank Charges */}
        <div className="form-section-wrapper">
          {/* TT Reimbursement */}
          <div className="form-section">
            <h3 className="form-section-title">TT REIMBURSEMENT</h3>

            <div className="form-section-content-container-single">
              {/* TT Reimbursement */}
              <div className="form-section-content">
                <label className="form-label">TT REIMBURSMENT</label>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_reim_allow"
                    checked={lcFormData.custom_reim_allow}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">ALLOWED</label>
                </div>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_reim_not_allow"
                    checked={lcFormData.custom_reim_not_allow}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">NOT ALLOWED</label>
                </div>
              </div>
              {/* CHARGES (ONLY IF ALLOWED) */}
              <div className="form-section-content">
                <label className="form-label">CHARGES (ONLY IF ALLOWED)</label>
                <div className="form-checkbox-group">
                  <input type="checkbox" />
                  <label className="form-label">APPLICANT</label>
                </div>
                <div className="form-checkbox-group">
                  <input type="checkbox" />
                  <label className="form-label">BENEFICIARY</label>
                </div>
              </div>
            </div>
          </div>

          {/* CONFIRMATION STATUS */}
          <div className="form-section">
            <h3 className="form-section-title">CONFIRMATION STATUS</h3>

            <div className="form-section-content-container-single">
              <div className="form-section-content">
                <label className="form-label">CONFIRMATION STATUS</label>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_without"
                    checked={lcFormData.custom_without}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">WITHOUT</label>
                </div>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_may_add"
                    checked={lcFormData.custom_may_add}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">MAY ADD</label>
                </div>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_add"
                    checked={lcFormData.custom_add}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">ADD</label>
                </div>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  CHARGES (ONLY IF ADD OR MAY ADD)
                </label>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_applicant"
                    checked={lcFormData.custom_applicant}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">APPLICANT</label>
                </div>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_beneficiary"
                    checked={lcFormData.custom_beneficiary}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">BENEFICIARY</label>
                </div>
              </div>
            </div>
          </div>

          {/* BANK CHARGES */}
          <div className="form-section">
            <h3 className="form-section-title">BANK CHARGES</h3>

            <div className="form-section-content-container-single">
              {/* INSIDE NEPAL */}
              <div className="form-section-content">
                <label className="form-label">INSIDE NEPAL</label>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_appli"
                    checked={lcFormData.custom_appli}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">APPLICANT</label>
                </div>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_bene"
                    checked={lcFormData.custom_bene}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">BENEFICIARY</label>
                </div>
              </div>

              {/* OUTSIDE NEPAL */}
              <div className="form-section-content">
                <label className="form-label">OUTSIDE NEPAL</label>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_app"
                    checked={lcFormData.custom_app}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">APPLICANT</label>
                </div>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_ben"
                    checked={lcFormData.custom_ben}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">BENEFICIARY</label>
                </div>
                <div className="form-checkbox-group">
                  <input
                    type="checkbox"
                    name="custom_othr"
                    checked={lcFormData.custom_othr}
                    onChange={handleDataChange}
                  />
                  <label className="form-label">OTHER</label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description, Specification and Quality of Goods and/or Services */}
        <div className="form-section">
          <h3 className="form-section-title">
            DESCRIPTION, SPECIFICATION AND QUALITY OF GOODS AND/OR SERVICES
          </h3>

          <div className="form-section-content-container-single pb-0">
            <div className="form-section-content">
              <label className="form-label">
                Description, Specification and Quality of Goods and/or Services
              </label>
              <textarea
                type="text"
                className="full-width form-input"
                placeholder="Enter the Descriptions of the Goods and Services"
                name="custom_desc"
                value={lcFormData.custom_desc}
                onChange={handleDataChange}
              />
            </div>
          </div>

          <div className="form-section-content-container">
            <div className="form-section-content">
              <label className="form-label">
                As Per Performa Invoice Number
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Performa Invoice Number"
                name="custom_as_per_invoice_number"
                value={lcFormData.custom_as_per_invoice_number}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-section-content">
              <label className="form-label">Dated (MM-DD-YY)</label>
              <input
                type="date"
                className="form-input"
                name="custom_dated"
                value={lcFormData.custom_dated}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-section-content">
              <label className="form-label">Master Good</label>
              <input
                type="text"
                className="form-input"
                name="custom__master_goods"
                value={lcFormData.custom__master_goods}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-section-content">
              <label className="form-label">HS Code</label>
              <input
                type="text"
                className="form-input"
                name="custom_hs_code"
                value={lcFormData.custom_hs_code}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-section-content">
              <label className="form-label">Selected Code</label>
              <input
                type="text"
                className="form-input"
                name="custom_selected_code"
                value={lcFormData.custom_selected_code}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-section-content">
              <label className="form-label">Quantity</label>
              <input
                type="number"
                className="form-input"
                name="custom_quantity"
                value={lcFormData.custom_quantity}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-section-content">
              <label className="form-label">Rate</label>
              <input
                type="text"
                className="form-input"
                name="custom_rate"
                value={lcFormData.custom_rate}
                onChange={handleDataChange}
              />
            </div>
          </div>
        </div>

        {/* Authorized to Debit Our Account */}
        <div className="form-section">
          <h3 className="form-section-title">
            AUTHORIZED TO DEBIT OUT ACCOUNT
          </h3>
          <div className="form-section-content-container-single">
            <div className="form-section-content">
              <label className="form-label">Account Number</label>
              <input
                type="text"
                className="form-input"
                name="custom_account_no"
                value={lcFormData.custom_account_no}
                onChange={handleDataChange}
              />
            </div>
          </div>
        </div>

        {/* Documents Required */}
        <DocumentRequiredLC
          handleDocumentRequiredDescription={handleDocumentRequiredDescription}
        ></DocumentRequiredLC>

        {/* Other Terms and Conditions */}
        <div className="form-section">
          <h3 className="form-section-title">Other Terms and Conditions</h3>

          <div className="form-section-content-container-single">
            <div className="form-section-content">
              <label className="form-label">
                Other conditions required as per attached sheet
              </label>
              <input type="text" className="form-input"></input>
            </div>
            <div className="form-section-content">
              <label className="form-label">Separate sheet attached</label>
              <div className="form-checkbox-group">
                <input type="checkbox" name="separateSheet" value="yes" />
                <label className="form-label">Yes</label>
              </div>
              <div className="form-checkbox-group">
                <input type="checkbox" name="separateSheet" value="no" />
                <label className="form-label">No</label>
              </div>
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="form-section">
          <h3 className="form-section-title">Documents</h3>

          <div className="form-section-content-container">
            <div className="form-section-content">
              <label className="form-label">Performa Invoice</label>
              <input type="file" className="form-file-upload-btn" />
            </div>
            <div className="form-section-content">
              <label className="form-label">BLBLNI</label>
              <input type="file" className="form-file-upload-btn" />
            </div>
          </div>
        </div>

        {/* Advising Bank Details */}
        <div className="form-section">
          <h3 className="form-section-title">Advising Bank Details</h3>

          <div className="form-section-content-container-single">
            <div className="form-section-content">
              <label className="form-label">Advising Bank Details</label>
              <input
                type="text"
                className="full-width form-input"
                name="custom_advisingbank"
                value={lcFormData.custom_advisingbank}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">
                PLEASE ISSUE IRREVOCABLE LC AS PER ABOVE DETAIL/ TERMS AND
                CONDITION ON OUR ACCOUNT WE GUARANTEE DUE COMPLIANCE /
                FULFILLMENT OF ALL OBLIGATIONS OF THE OPENER / APPLICANT /
                IMPORTER / BUYER UNDER THIS LC AS PER TERMS AND CONDITIONS OF
                LC, GIBLPOLICIES/PRACTICES, UCPDC, NRB REGULATION, DIRECTIVE,
                CIRCULAR AND STANDARD BANKING PRACTICES, WE ALSO UNCONDITIONALLY
                ACCEPT THE SECURITY AGREEMENT PRINTED IN THIS FORM.
              </label>
            </div>
          </div>
        </div>

        <hr className="form-horizontal-line"></hr>

        {/*Terms and Conditions*/}
        <div className="form-section">
          <div className="form-section-content-container-single">
            <div className="form-section-content">
              <div className="form-checkbox-group mb-0">
                <input type="checkbox" />
                <label>Terms and Conditions Apply</label>
              </div>
            </div>
          </div>
        </div>

        {/* Button Section  */}
        <section className="flex justify-end gap-4 mt-6">
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-200"
              type="submit"
            >
              Submit
            </button>
            <button
              className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition duration-200"
              type="button"
            >
              Save as Draft
            </button>
          </section>
      </div>
    </form>
  );
};
export default LCIssuanceForm;
