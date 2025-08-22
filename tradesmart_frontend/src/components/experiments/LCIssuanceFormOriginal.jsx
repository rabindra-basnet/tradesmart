import React, { useState, useEffect } from "react";
import "./css/LCIssuanceForm.css";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import DocumentRequiredLC from "../DocumentRequiredLC";
import { useLocation } from "react-router-dom";

const LCIssuanceForm = ({ onAddLcIssuance }) => {
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);

  const navigate = useNavigate(); // Initialize useNavigate

  const [lcFormData, setLcFormData] = useState({
    // Nature of LC
    name: "",
    custom_nature_of_lc: "", // Default as empty string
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
    custom_beneficiary_name: "", // Default as empty string
    custom_city: "", // Default as empty string
    custom_email: "", // Default as empty string
    custom_acc_number: "", // Default as empty string
    custom_pan_card: "", // Default as empty string
    custom_country: "", // Default as empty string
    custom_street: "", // Default as empty string
    custom_mobile_code: "", // Default as empty string
    custom_swift_code: "", // Default as empty string
    custom_province: "", // Default as empty string
    custom_postal: "", // Default as empty string
    custom_phone_no: "", // Default as empty string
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

    //Handling the states of all the radio buttons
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
              ? Array.from(files) // Convert FileList to a standard array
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
  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setError("");
  };

  //Submiting the data to the AI
  const handleDocumentSubmit = async (event) => {
    event.preventDefault();

    if (!file) {
      setError("Please upload a document.");
      return;
    }

    try {
      // Simulate sending to AI API (replace this with actual API call logic)
      setTimeout(() => {
        console.log("File sent to AI:", file); // Log the file (debugging)
        setLcFormData({
          applicant_name: "Ashaya Sah" || "",
          account_number: "13420002008" || "",
          phone: "9810126827" || "",
          custom_beneficiary_name: "Hero Rabindra" || "",
        });
      }, 2000); // Simulate delay
    } catch (err) {
      setError("Something went wrong while processing the file.");
    }
  };

  //Handle Submit Hai
  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editLcRowData
      ? `http://192.168.10.3/api/resource/Letter of Credit/${editLcRowData.name}`
      : "http://192.168.10.3/api/resource/Letter of Credit";

    try {
      const response = await fetch(url, {
        method: editLcRowData ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `f8f1e1014a48b81:80cdf3e4ce12e94`, // Add prefix if needed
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

      navigate("/onlinelc/tradesmart/lc-issuance", { replace: true });
    } catch (error) {
      console.error("Error submitting form:", error);
      setError(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-container">
        {/* Title Heading */}
        <h1 className="form-title">LC FORM DECENTRALIZED</h1>

        {/* Subheading with Logo and Text */}
        <div className="form-subheading">
          <img src={Logo} alt="Global Logo" className="form-logo" />
          <h2 className="form-subheading-text">
            Welcome to Nepal ABC Bank LC Form
          </h2>
        </div>

        {/* Horizontal Line */}
        <hr className="form-horizontal-line" />

        {/* Nature of LC */}
        <div className="form-field-row">
          <div className="form-field">
            <label className="form-label">NATURE OF LC</label>
            <div class="custom-select-wrapper">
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
                <option value="export">EXPORT LC</option>
                <option value="import">IMPORT LC</option>
              </select>
            </div>
          </div>
          <div className="form-field">
            <div>
              <label
                htmlFor="document"
                style={{ display: "block", marginBottom: "8px" }}
              >
                Add Document:
              </label>
              <input
                type="file"
                id="document"
                name="document"
                accept=".pdf,.docx,.txt"
                onChange={handleFileChange}
                style={{ marginBottom: "16px" }}
              />
            </div>
            <button
              className="form-button submit-button"
              onClick={handleDocumentSubmit}
              style={{ padding: "8px 16px", cursor: "pointer" }}
            >
              Submit
            </button>
          </div>
        </div>

        {/* Applicant Name and Address */}
        <div className="form-section">
          <h3 className="form-section-title">APPLICANT NAME AND ADDRESS</h3>
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">NAME</label>
              <input
                type="text"
                className="form-input"
                name="applicant_name"
                value={lcFormData.applicant_name}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-field">
              <label className="form-label">ADDRESS</label>
              <input
                type="text"
                className="form-input"
                name="applicant_address"
                value={lcFormData.applicant_address}
                onChange={handleDataChange}
              />
            </div>
          </div>
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">ACCOUNT NUMBER</label>
              <input
                type="text"
                className="form-input"
                name="account_number"
                value={lcFormData.account_number}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-field">
              <label className="form-label">POSTAL CODE</label>
              <input
                type="text"
                className="form-input"
                name="postal_code"
                value={lcFormData.postal_code}
                onChange={handleDataChange}
              />
            </div>
          </div>
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">EMAIL</label>
              <input
                type="email"
                className="form-input"
                name="applicant_email"
                value={lcFormData.applicant_email}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-field">
              <label className="form-label">PAN NUMBER</label>
              <input
                type="text"
                className="form-input"
                name="pan_no"
                value={lcFormData.pan_no}
                onChange={handleDataChange}
              />
            </div>
          </div>
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">EXIM CODE</label>
              <input
                type="text"
                className="form-input"
                name="exim_code"
                value={lcFormData.exim_code}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-field">
              <label className="form-label">PHONE (+977)</label>
              <input
                type="tel"
                className="form-input"
                placeholder="+977"
                name="phone"
                value={lcFormData.phone}
                onChange={handleDataChange}
              />
            </div>
          </div>
        </div>

        {/* Beneficiary Name and Address */}
        <div className="form-section">
          <h3 className="form-section-title">BENEFICIARY NAME AND ADDRESS</h3>
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">NAME</label>
              <input
                type="text"
                className="form-input"
                name="custom_beneficiary_name"
                value={lcFormData.custom_beneficiary_name}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-field">
              <label className="form-label">COUNTRY</label>
              <select
                className="form-select"
                name="custom_country"
                value={lcFormData.custom_country}
                onChange={handleDataChange}
              >
                <option value="" disabled>
                  Select Country
                </option>
                <option value="nepal">Nepal</option>
                <option value="india">India</option>
              </select>
            </div>
          </div>
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">ADDRESS</label>
              <input type="text" className="form-input" />
            </div>
            <div className="form-field">
              <label className="form-label">PHONE</label>
              <input
                type="tel"
                className="form-input"
                name="custom_phone_no"
                value={lcFormData.custom_phone_no}
                onChange={handleDataChange}
              />
            </div>
          </div>
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">EMAIL</label>
              <input
                type="email"
                className="form-input"
                name="custom_email"
                value={lcFormData.custom_email}
                onChange={handleDataChange}
              />
            </div>
          </div>
        </div>

        {/* Mode of Transmission, Currency, Tolerance */}
        <div className="form-section flex-row">
          {/* Mode of Transmission Section */}
          <div className="form-section-item">
            <h3 className="form-section-title">MODE OF TRANSMISSION</h3>
            <label className="form-label">Mode of Transmission</label>
            <div
              className="form-radio"
              style={{ display: "flex", alignItems: "center" }}
            >
              <input
                type="checkbox"
                id="teleTransmission"
                name="custom_by_tele_transmission"
                value={lcFormData.custom_by_tele_transmission}
                onChange={handleDataChange}
              />
              <label
                htmlFor="teleTransmission"
                style={{ padding: "1rem", margin: "0px" }}
              >
                BY TELE TRANSMISSION
              </label>
            </div>
          </div>

          {/* Currency Section */}
          <div className="form-section-item">
            <h3 className="form-section-title">CURRENCY AND AMOUNT</h3>
            <div className="form-field-container">
              <div className="form-field">
                <label className="form-label">CURRENCY</label>
                <select
                  className="form-select"
                  value={lcFormData.custom_currency}
                  name="custom currency"
                  onChange={handleDataChange}
                >
                  <option value="" disabled>
                    Select Currency
                  </option>
                  <option value="usd">USD</option>
                  <option value="npr">NPR</option>
                </select>
              </div>
              <div className="form-field">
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
          <div className="form-section-item">
            <h3 className="form-section-title">TOLERANCE</h3>
            <div className="form-field-container">
              <div className="form-field">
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
              <div className="form-field">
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
          <h3 className="form-section-title">INCOTERMS</h3>
          <div className="form-field-container">
            <div className="form-field">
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
            <div className="form-field">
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
          <h3 className="form-section-title">TENURE/PAYMENT TERMS</h3>
          <div className="form-field-contailer">
            <div className="form-radio-group">
              <input
                type="checkbox"
                id="tenure"
                name="custom_sight"
                checked={lcFormData.custom_sight}
                onChange={handleDataChange}
              />
              <label htmlFor="sight">SIGHT</label>

              <input
                type="checkbox"
                id="usance"
                name="custom_usance"
                checked={lcFormData.custom_usance}
                onChange={handleDataChange}
              />
              <label htmlFor="usance">USANCE</label>
            </div>

            <div className="form-radio-group">
              <input
                type="checkbox"
                id="mixedPayment"
                name="custom_mixed_payment"
                checked={lcFormData.custom_mixed_payment}
                onChange={handleDataChange}
              />
              <label htmlFor="mixedPayment">MIXED PAYMENT</label>
              <input
                type="checkbox"
                id="deferredPayment"
                name="custom_differed_payment"
                checked={lcFormData.custom_differed_payment}
                onChange={handleDataChange}
              />
              <label htmlFor="deferredPayment">DEFERRED PAYMENT</label>
            </div>

            <div className="form-field">
              <label className="form-label">OTHER PAYMENT DETAILS</label>
              <input
                type="text"
                className="custom_payment_details"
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
          <div className="form-field-row">
            <div className="form-field">
              <label className="form-label">
                CREDIT AVAILABLE WITH / NEGOTIATING BANK
              </label>
              <input
                type="text"
                className="form-input"
                name="custom_negotiating_bank"
                value={lcFormData.custom_negotiating_bank}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-field">
              <label className="form-label">BY</label>
              <select
                className="form-select"
                value={lcFormData.custom_by}
                name="custom_by"
                onChange={handleDataChange}
              >
                <option value="NEGOTIATION">NEGOTIATION</option>
                <option value="ACCEPTANCE">ACCEPTANCE</option>
                <option value="DEF PAYMENT">DEF PAYMENT</option>
                <option value="MIXED PAYMENT">MIXED PAYMENT</option>
                <option value="PAYMENT">PAYMENT</option>
              </select>
            </div>
          </div>
        </div>

        {/* Partial Shipment, Transshipment, Shipment From */}
        <div className="form-section flex-row">
          {/* Partial Shipment Section */}
          <div className="form-section-item">
            <h3 className="form-section-title">PARTIAL SHIPMENT</h3>
            <label className="form-label">PARTIAL SHIPMENT</label>
            <div className="form-radio-group">
              <input
                type="checkbox"
                id="partialShipmentAllowed"
                name="custom_allowed"
                checked={lcFormData.custom_allowed}
                onChange={handleDataChange}
              />
              <label htmlFor="partialShipmentAllowed">ALLOWED</label>
              <input
                type="checkbox"
                id="partialShipmentNotAllowed"
                name="custom_not_allowed"
                checked={lcFormData.custom_not_allowed}
                onChange={handleDataChange}
              />
              <label htmlFor="partialShipmentNotAllowed">NOT ALLOWED</label>
            </div>
          </div>

          {/* Transshipment Section */}
          <div className="form-section-item">
            <h3 className="form-section-title">TRANSSHIPMENT</h3>
            <label className="form-label">TRANSSHIPMENT</label>
            <div className="form-radio-group">
              <input
                type="checkbox"
                id="transshipmentAllowed"
                name="custom_allow"
                checked={lcFormData.custom_allow}
                onChange={handleDataChange}
              />
              <label htmlFor="transshipmentAllowed">ALLOWED</label>
              <input
                type="checkbox"
                id="transshipmentNotAllowed"
                name="custom_now_allow"
                checked={lcFormData.custom_now_allow}
                onChange={handleDataChange}
              />
              <label htmlFor="transshipmentNotAllowed">NOT ALLOWED</label>
            </div>
          </div>

          {/* Shipment Form Section */}
          <div className="form-section-item">
            <h3 className="form-section-title">SHIPMENT FROM</h3>
            <div className="form-field">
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

        {/* Port of Loading, Port of Discharge */}
        <div className="form-section flex-row">
          {/* Port of Loading Section */}
          <div className="form-section-item">
            <h3 className="form-section-title">
              PORT OF LOADING / AIRPORT OF DEPARTURE
            </h3>
            <div className="form-field">
              <label>PORT OF LOADING</label>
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

          {/* Port of Discharge Section */}
          <div className="form-section-item">
            <h3 className="form-section-title">
              PORT OF DISCHARGE / AIRPORT OF DESTINATION
            </h3>
            <div className="form-field">
              <label>PORT OF DISCHARGE</label>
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

        {/* Place of Final Destination, Custom Entry Point in Nepal */}
        <div className="form-section flex-row">
          {/* Place of Final Destination Section */}
          <div className="form-section-item">
            <h3 className="form-section-title">PLACE OF FINAL DESTINATION</h3>
            <div className="form-field">
              <label>PLACE OF FINAL DESTINATION</label>
              <input
                type="text"
                className="form-input"
                placeholder="Final Destination/Place of Delivery"
                name="custom_place_of_delivery"
                value={lcFormData.custom_place_of_delivery}
                onChange={handleDataChange}
              />
            </div>
          </div>

          {/* Custom Entry Point Section */}
          <div className="form-section-item">
            <h3 className="form-section-title">CUSTOM ENTRY POINT</h3>
            <div className="flex-row">
              <div className="form-field">
                <label>CUSTOM ENTRY POINT</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Custom Entry Point"
                  name="custom_custom_entry"
                  value={lcFormData.custom_custom_entry}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-field">
                <label>If other (specify):</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Specify if other"
                  name="custom_if_other_specific"
                  value={lcFormData.custom_if_other_specific}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Expiry/Shipment Details */}
        <div className="form-section">
          <h3 className="form-section-title">EXPIRY / SHIPMENT DETAILS</h3>
          <div className="input-row flex-row">
            {/* Latest Date of Shipment Field */}
            <div className="form-field">
              <label>LATEST DATE OF SHIPMENT</label>
              <input
                type="date"
                className="form-input"
                name="custom_latest_date_of_shipment"
                value={lcFormData.custom_latest_date_of_shipment}
                onChange={handleDataChange}
              />
            </div>

            {/* Expiry Date Field */}
            <div className="form-field">
              <label>EXPIRY DATE</label>
              <input
                type="date"
                className="form-input"
                name="custom_expiry_date"
                value={lcFormData.custom_exipry_date}
                onChange={handleDataChange}
              />
            </div>

            {/* Document Presentation Period Field */}
            <div className="form-field">
              <label>DOCUMENT PRESENTATION PERIOD</label>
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
            <div className="form-field">
              <label>PLACE OF EXPIRY</label>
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
        <div className="form-section flex-row">
          {/* TT Reimbursement */}
          <div className="form-section-item">
            <h3 className="form-section-title">TT REIMBURSEMENT</h3>
            <label className="form-label">TT REIMBURSMENT</label>

            {/* TT Reimbursement */}
            <div className="form-radio-group">
              <input
                type="checkbox"
                name="custom_reim_allow"
                checked={lcFormData.custom_reim_allow}
                onChange={handleDataChange}
              />
              <label>ALLOWED</label>
              <input
                type="checkbox"
                name="custom_reim_not_allow"
                checked={lcFormData.custom_reim_not_allow}
                onChange={handleDataChange}
              />
              <label>NOT ALLOWED</label>
            </div>

            {/* CHARGES (ONLY IF ALLOWED) */}
            <label className="form-label">CHARGES (ONLY IF ALLOWED)</label>
            <div className="form-radio-group">
              <input type="checkbox" />
              <label>APPLICANT</label>
              <input type="checkbox" />
              <label>BENEFICIARY</label>
            </div>
          </div>

          {/* CONFIRMATION STATUS */}
          <div className="form-section-item">
            <h3 className="form-section-title">CONFIRMATION STATUS</h3>
            <label className="form-label">CONFIRMATION STATUS</label>
            <div className="form-radio-group">
              <input
                type="checkbox"
                name="custom_without"
                checked={lcFormData.custom_without}
                onChange={handleDataChange}
              />
              <label>WITHOUT</label>
              <input
                type="checkbox"
                name="custom_may_add"
                checked={lcFormData.custom_may_add}
                onChange={handleDataChange}
              />
              <label>MAY ADD</label>
              <input
                type="checkbox"
                name="custom_add"
                checked={lcFormData.custom_add}
                onChange={handleDataChange}
              />
              <label>ADD</label>
            </div>

            <label className="form-label">
              CHARGES (ONLY IF ADD OR MAY ADD)
            </label>
            <div className="form-radio-group">
              <input
                type="checkbox"
                name="custom_applicant"
                checked={lcFormData.custom_applicant}
                onChange={handleDataChange}
              />
              <label>APPLICANT</label>
              <input
                type="checkbox"
                name="custom_beneficiary"
                checked={lcFormData.custom_beneficiary}
                onChange={handleDataChange}
              />
              <label>BENEFICIARY</label>
            </div>
          </div>

          {/* BANK CHARGES */}
          <div className="form-section-item">
            <h3 className="form-section-title">BANK CHARGES</h3>

            {/* INSIDE NEPAL */}
            <label className="form-label">INSIDE NEPAL</label>
            <div className="form-radio-group">
              <input
                type="checkbox"
                name="custom_appli"
                checked={lcFormData.custom_appli}
                onChange={handleDataChange}
              />
              <label>APPLICANT</label>
              <input
                type="checkbox"
                name="custom_bene"
                checked={lcFormData.custom_bene}
                onChange={handleDataChange}
              />
              <label>BENEFICIARY</label>
            </div>

            {/* OUTSIDE NEPAL */}
            <label className="form-label">OUTSIDE NEPAL</label>
            <div className="form-radio-group">
              <input
                type="checkbox"
                name="custom_app"
                checked={lcFormData.custom_app}
                onChange={handleDataChange}
              />
              <label>APPLICANT</label>
              <input
                type="checkbox"
                name="custom_ben"
                checked={lcFormData.custom_ben}
                onChange={handleDataChange}
              />
              <label>BENEFICIARY</label>
              <input
                type="checkbox"
                name="custom_othr"
                checked={lcFormData.custom_othr}
                onChange={handleDataChange}
              />
              <label htmlFor="transshipmentNotAllowed">OTHER</label>
            </div>
          </div>
        </div>

        {/* Description, Specification and Quality of Goods and/or Services */}
        <div className="form-section">
          <h3 className="form-section-title">
            DESCRIPTION, SPECIFICATION AND QUALITY OF GOODS AND/OR SERVICES
          </h3>
          <div className="form-field">
            <label>
              Description, Specification and Quality of Goods and/or Services
            </label>
            <textarea
              type="text"
              className="full-width form-input"
              name="custom_desc"
              value={lcFormData.custom_desc}
              onChange={handleDataChange}
            />
          </div>

          <div className="form-row flex-row">
            <div className="form-field">
              <label>As Per Performa Invoice Number</label>
              <input
                type="text"
                className="form-input"
                name="custom_as_per_invoice_number"
                value={lcFormData.custom_as_per_invoice_number}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-field">
              <label>Dated (MM-DD-YY)</label>
              <input
                type="date"
                className="form-input"
                name="custom_dated"
                value={lcFormData.custom_dated}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-field">
              <label>Master Good</label>
              <input
                type="text"
                className="form-input"
                name="custom__master_goods"
                value={lcFormData.custom__master_goods}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-field">
              <label>HS Code</label>
              <input
                type="text"
                className="form-input"
                name="custom_hs_code"
                value={lcFormData.custom_hs_code}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-field">
              <label>Selected Code</label>
              <input
                type="text"
                className="form-input"
                name="custom_selected_code"
                value={lcFormData.custom_selected_code}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-field">
              <label>Quantity</label>
              <input
                type="number"
                className="form-input"
                name="custom_quantity"
                value={lcFormData.custom_quantity}
                onChange={handleDataChange}
              />
            </div>

            <div className="form-field">
              <label>Rate</label>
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
          <label>Account Number</label>
          <input
            type="text"
            className="form-input"
            name="custom_account_no"
            value={lcFormData.custom_account_no}
            onChange={handleDataChange}
          />
        </div>

        {/* Documents Required */}
        <DocumentRequiredLC
          handleDocumentRequiredDescription={handleDocumentRequiredDescription}
        ></DocumentRequiredLC>

        {/* Other Terms and Conditions */}
        <div className="form-group">
          <h3 className="form-section-title">Other Terms and Conditions</h3>
          <label>Other conditions required as per attached sheet</label>
          <input type="text" className="form-input"></input>
        </div>
        <div className="form-group">
          <label>Separate sheet attached</label>
          <div className="form-radio-group">
            <input type="radio" name="separateSheet" value="yes" />
            <label>Yes</label>
            <input type="radio" name="separateSheet" value="no" />
            <label>No</label>
          </div>
        </div>

        {/* Documents */}
        <div className="form-group">
          <h3 className="form-section-title">Documents</h3>
          <div className="form-section-container flex-row">
            <div className="file-upload-row">
              <label>Performa Invoice</label>
              <input type="file" />
            </div>
            <div className="file-upload-row">
              <label>BLBLNI</label>
              <input type="file" />
            </div>
          </div>
        </div>
        <br></br>
        <hr></hr>
        {/*Terms and Conditions*/}
        <div className="form-group tANDc">
          <input type="checkbox" />
          <label>Terms and Conditions Apply</label>
        </div>

        <div className="form-buttons">
          <button className="form-button submit-button" type="submit">
            Submit
          </button>
          <button className="form-button save-button" type="button">
            Save as Draft
          </button>
        </div>
        {/* Advising Bank Details */}
        <div className="form-group">
          <h3 className="form-section-title">Advising Bank Details</h3>
          <label>Advising Bank Details</label>
          <input
            type="text"
            className="full-width form-input"
            name="custom_advisingbank"
            value={lcFormData.custom_advisingbank}
            onChange={handleDataChange}
          />
          <div className="document-form-field text-section">
            <label>
              PLEASE ISSUE IRREVOCABLE LC AS PER ABOVE DETAIL/ TERMS AND
              CONDITION ON OUR ACCOUNT WE GUARANTEE DUE COMPLIANCE / FULFILLMENT
              OF ALL OBLIGATIONS OF THE OPENER / APPLICANT / IMPORTER / BUYER
              UNDER THIS LC AS PER TERMS AND CONDITIONS OF LC,
              GIBLPOLICIES/PRACTICES, UCPDC, NRB REGULATION, DIRECTIVE, CIRCULAR
              AND STANDARD BANKING PRACTICES, WE ALSO UNCONDITIONALLY ACCEPT THE
              SECURITY AGREEMENT PRINTED IN THIS FORM.
            </label>
          </div>
        </div>


      </div>
    </form>
  );
};
export default LCIssuanceForm;
