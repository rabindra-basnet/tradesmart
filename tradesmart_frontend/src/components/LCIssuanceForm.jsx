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

  // Handling the edit and reuse feature
  const location = useLocation();
  const editLcRowData = location.state?.editLcRowData || null;
  const reuseLcRowData = location.state?.reuseLcRowData || null;

  useEffect(() => {
    if (editLcRowData) {
      setLcFormData((prevState) => ({
        ...prevState,
        ...editLcRowData,
      }));
    }
    if (reuseLcRowData) {
      setLcFormData((prevState) => ({
        ...prevState,
        ...reuseLcRowData,
      }));
    }
  }, [editLcRowData, reuseLcRowData]); // Dependency: Runs when editLcRowData changes

  // Document Required Description
  const handleDocumentRequiredDescription = (desc) => {
    setLcFormData((prevState) => ({
      ...prevState,
      custom_description: desc,
    }));
    console.log("Received data from child:", desc);
  };

  // Handling the changes of states of all the values from the form
  const handleDataChange = (e) => {
    const { name, value, checked, type, files } = e.target;

    // Handling the states of all checkbox buttons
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
        [name]: type === "checkbox" ? checked : type === "file" ? files[0] : value,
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

  // Handling the AI file submit and response
  const [aiResponseData, setAiResponseData] = useState({});
  const handleAIFileUpload = (aiResponse) => {
    setFile(aiResponse);
    setAiResponseData(aiResponse);
    console.log("This is the response of Ai : ", aiResponse);
    const responseFromAi = {
      applicant_name: aiResponse.lc_form_data.Applicant.Name || "", // Default as empty string
      postal_code: aiResponse.lc_form_data.Applicant.PostalCode || "", // Default as empty string
      exim_code: "", // Default as empty string
      account_number: "", // Default as empty string
      phone: aiResponse.lc_form_data.Applicant.ContactNumber || "", // Default as empty string
      pan_no: aiResponse.lc_form_data.Applicant.PAN || "", // Default as empty string
      applicant_address: aiResponse.lc_form_data.Applicant.Address || "", // Default as empty string
      applicant_email: aiResponse.lc_form_data.Applicant.Email || "", // Default as empty string
      channel: "", // Default as empty string

      // Beneficiary Data
      custom_beneficiary_name: aiResponse.lc_form_data.Beneficiary.Name || "",
      custom_country: aiResponse.lc_form_data.Beneficiary.Country || "",
      custom_city: aiResponse.lc_form_data.Beneficiary.Address || "",
      custom_phone_no: aiResponse.lc_form_data.Beneficiary.PhoneNumber || "",
      custom_email: aiResponse.lc_form_data.Beneficiary.Email || "",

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
    setLcFormData((prevState) => ({
      ...prevState,
      ...responseFromAi,
    }));
  };

  // Handle Submit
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
          Authorization: "Bearer f22c7e0d8ad50b0:e2c72513b7e429e", // Add prefix if needed
          credentials: "omit",
        },
        body: JSON.stringify(lcFormData),
      });

      if (!response.ok) {
        const errorText = await response.text(); // Get the response text for debugging
        throw new Error(`Failed to submit the data: ${response.status} ${errorText}`);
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
        {/* Form Title Section */}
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

        {/* AI File Upload Section */}
        <div className="form-section">
          <AIFileUpload onFileUpload={handleAIFileUpload} />
        </div>

        {/* Nature of LC */}
        <div className="form-section">
          <h3 className="form-section-title">NATURE OF LC</h3>
          <div className="form-section-content-container">
            <div className="form-section-content">
              <label className="form-label">
                NATURE OF LC
                <span className="ml-1 text-red-500">*</span>
              </label>
              <select
                className="form-select"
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
              <label className="form-label">
                ACCOUNT NUMBER
                <span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Account Number"
                name="account_number"
                value={lcFormData.account_number}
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
              <label className="form-label">
                PHONE (+977)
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
              <label className="form-label">
                Beneficiary NAME
                <span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Beneficiary Name"
                name="custom_beneficiary_name"
                value={lcFormData.custom_beneficiary_name}
                onChange={handleDataChange}
                required
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">
                ACCOUNT NUMBER
                <span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Account Number"
                name="custom_acc_number"
                value={lcFormData.custom_acc_number}
                onChange={handleDataChange}
                required
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">ADDRESS 1</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Beneficiary Address"
                name="custom_city"
                value={lcFormData.custom_city}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">ADDRESS 2</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Beneficiary Address"
                name="custom_city"
                value={lcFormData.custom_city}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">ADDRESS 3</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter Beneficiary Address"
                name="custom_city"
                value={lcFormData.custom_city}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">EMAIL</label>
              <input
                type="email"
                className="form-input"
                placeholder="abc@email.com"
                name="custom_email"
                value={lcFormData.custom_email}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">Mobile CODE</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter EXIM Code"
                name="custom_mobile_code"
                value={lcFormData.custom_mobile_code}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">
                PHONE (+977)
                <span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="tel"
                className="form-input"
                placeholder="+977"
                name="custom_phone_no"
                value={lcFormData.custom_phone_no}
                onChange={handleDataChange}
                required
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">EXIM CODE</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter EXIM Code"
                name="custom_pan_card"
                value={lcFormData.custom_pan_card}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">PAN NUMBER</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter PAN Number"
                name="custom_pan_card"
                value={lcFormData.custom_pan_card}
                onChange={handleDataChange}
              />
            </div>
          </div>
        </div>

        {/* LC Issuance */}
        <div className="form-section">
          <h3 className="form-section-title">LC Issuance</h3>
          <div className="form-section-content-container-single">
            <div className="form-section-content">
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="lc_issuance_tansferrable"
                  checked={lcFormData.custom_without}
                  onChange={handleDataChange}
                />
                <label className="form-label">Transferrable</label>
              </div>
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="custom_may_add"
                  checked={lcFormData.custom_may_add}
                  onChange={handleDataChange}
                />
                <label className="form-label">Revolving</label>
              </div>
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="custom_add"
                  checked={lcFormData.custom_add}
                  onChange={handleDataChange}
                />
                <label className="form-label">Open Ended</label>
              </div>
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="custom_add"
                  checked={lcFormData.custom_add}
                  onChange={handleDataChange}
                />
                <label className="form-label">Red Letter</label>
              </div>
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="custom_add"
                  checked={lcFormData.custom_add}
                  onChange={handleDataChange}
                />
                <label className="form-label">StandBy</label>
              </div>
            </div>
          </div>
        </div>

        {/* LC Details */}
        <div className="form-section">
          <h3 className="form-section-title">LC Details</h3>
          <div className="form-section-content-container">
            <div className="form-section-content">
              <label className="form-label">
                Form of Documentary Credit
                <span className="ml-1 text-red-500">*</span>
              </label>
              <select
                name="form_of_documentary_credit"
                value={lcFormData.form_of_documentary_credit}
                onChange={handleDataChange}
                required
              >
                <option value="Irrevocable">Irrevocable</option>
                <option value="Revocable">Revocable</option>
              </select>
            </div>
            <div className="form-section-content">
              <label className="form-label">Date of Issue</label>
              <input
                type="date"
                className="form-input"
                name="issue_date"
                value={lcFormData.issue_date}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">
                Applicable Rules
                <span className="ml-1 text-red-500">*</span>
              </label>
              <select
                name="applicable_rules"
                value={lcFormData.applicable_rules}
                onChange={handleDataChange}
                required
              >
                <option value="UCP">UPC</option>
                <option value="ISBP">ISBP</option>
                <option value="URC">URC</option>
                <option value="URDG">URDG</option>
                <option value="URR">URR</option>
              </select>
            </div>
            <div className="form-section-content">
              <label className="form-label">Transferring Bank Name</label>
              <select
                className="form-input"
                name="transfering_bank_name"
                value={lcFormData.transfering_bank_name}
                onChange={handleDataChange}
              >
                <option value="">Select Bank</option>
                <option value="SBI Nepal">SBI Nepal</option>
                <option value="Nabil Bank">Nabil Bank</option>
                <option value="Standard Chartered Bank Nepal">Standard Chartered Bank Nepal</option>
                <option value="Nepal Investment Bank">Nepal Investment Bank</option>
                <option value="Himalayan Bank">Himalayan Bank</option>
                <option value="Bank of Kathmandu and Nepal">Bank of Kathmandu and Nepal</option>
              </select>
            </div>
            <div className="form-section-content">
              <label className="form-label">Swift Code</label>
              <input
                type="text"
                className="form-input"
                name="swift_code"
                value={lcFormData.swift_code}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">Transfering Party</label>
              <input
                type="text"
                className="form-input"
                name="transfering_party"
                value={lcFormData.tansfering_party}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">Place of Expiry</label>
              <input
                type="text"
                className="form-input"
                name="place_of_expiry"
                value={lcFormData.custom_place_of_expiry}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">Date of Expiry</label>
              <input
                type="date"
                className="form-input"
                name="expiry_date"
                value={lcFormData.expiry_date}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">
                Amount Currency Code
                <span className="ml-1 text-red-500">*</span>
              </label>
              <select
                name="amount_currency_code"
                value={lcFormData.amount_currenct_code}
                onChange={handleDataChange}
                required
              >
                <option value="AED">AED</option>
                <option value="AUD">AUD</option>
                <option value="BHD">BHD</option>
              </select>
            </div>
            <div className="form-section-content">
              <label className="form-label">Amount</label>
              <input
                type="text"
                className="form-input"
                name="lc_amount"
                value={lcFormData.lc_amount}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">Tolerance(+)</label>
              <input
                type="text"
                className="form-input"
                name="lc_tolerance"
                value={lcFormData.lc_tolerance}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">Max Credit Amount</label>
              <input
                type="text"
                className="form-input"
                name="max_credit_amount"
                value={lcFormData.max_credit_amount}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">Add. Amount Covered</label>
              <input
                type="text"
                className="form-input"
                name="add_amount_covered"
                value={lcFormData.add_amount_covered}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">Charge Code</label>
              <input
                type="text"
                className="form-input"
                name="charge_code"
                value={lcFormData.charge_code}
                onChange={handleDataChange}
              />
            </div>
            <div className="form-section-content">
              <label className="form-label">Ref to Pre Advice</label>
              <input
                type="text"
                className="form-input"
                name="Ref_to_pre_advice"
                value={lcFormData.Ref_to_pre_advice}
                onChange={handleDataChange}
              />
            </div>
            {/* Credit Available with */}
            <div className="form-section-content">
              <label className="form-label">Credit Available With</label>
              <select
                className="form-input"
                name="credit_available_with"
                value={lcFormData.credit_available_with}
                onChange={handleDataChange}
              >
                <option value="">Select Bank</option>
                <option value="Specific Bank">Specific Bank</option>
                <option value="Any Bank">Any Bank</option>
              </select>
            </div>
          </div>
        </div>

        {/* Credit Available By */}
        <div className="form-section">
          <h3 className="form-section-title">Credit Available By</h3>
          <div className="form-section-content-container-single">
            <div className="form-section-content">
              {/* Payment Checkbox */}
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="lc_issuance_tansferrable"
                  checked={lcFormData.custom_without}
                  onChange={handleDataChange}
                />
                <label className="form-label">Payment</label>
              </div>
              {/* Negotiation Checkbox */}
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="custom_may_add"
                  checked={lcFormData.custom_may_add}
                  onChange={handleDataChange}
                />
                <label className="form-label">Negotiation</label>
              </div>
              {/* Acceptance Checkbox */}
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="custom_add"
                  checked={lcFormData.custom_add}
                  onChange={handleDataChange}
                />
                <label className="form-label">Acceptance</label>
              </div>
              {/* Deferred Payment Checkbox */}
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="custom_add"
                  checked={lcFormData.custom_add}
                  onChange={handleDataChange}
                />
                <label className="form-label">Deferred Payment</label>
              </div>
              {/* Mixed Amount Checkbox */}
              <div
                className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="custom_add"
                  checked={lcFormData.custom_add}
                  onChange={handleDataChange}
                />
                <label className="form-label">Mixed Amount</label>
              </div>
              {/* Drafts At (42C) Dropdown */}
              <div className="form-section-content">
                <label className="form-label">
                  Drafts At (42C)
                  <span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  name="drafts_at"
                  value={lcFormData.drafts_at}
                  onChange={handleDataChange}
                  required
                >
                  <option value="select">Select</option>
                </select>
              </div>
              {/* Drawee Input Field */}
              <div className="form-section-content">
                <label className="form-label">Drawee</label>
                <input
                  type="text"
                  className="form-input"
                  name="form_drawee"
                  value={lcFormData.form_drawee}
                  onChange={handleDataChange}
                />
              </div>

              {/*Payment Details*/}

              <div className="form-section-content">
                <label className="form-label">Deffered Payment Details</label>
                <input
                type="text"
                className="form-input"
                name="deferred_payment_details"
                value={lcFormData.deferred_payment_details}
                onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">Mixed Payment Details</label>
                <input
                type="text"
                className="form-input"
                name="mixed_payment_details"
                value={lcFormData.mixed_payment_details}
                onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                    <label className="form-label">
                      Tenor
                      <span className="ml-1 text-red-500">*</span>
                    </label>
                    <Select
                      name="lc_tenor"
                      value={lcFormData.lc_tenor}
                      onChange={handleDataChange}
                      required
                    >
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                    </Select>
              </div>

              <div className="form-section-content">
                    <label className="form-label">
                      Due Date Indicator
                      <span className="ml-1 text-red-500">*</span>
                    </label>
                    <Select
                      name="due_date_indicator"
                      value={lcFormData.due_date_indicator}
                      onChange={handleDataChange}
                      required
                    >
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                    </Select>
               </div>


               {/*Shipment Details*/}

               <div className="form-section-content">
                    <label className="form-label">
                      Partial Shipment
                      <span className="ml-1 text-red-500">*</span>
                    </label>
                    <Select
                      name="partial_shipment"
                      value={lcFormData.partial_shipment}
                      onChange={handleDataChange}
                      required
                    >
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                    </Select>
               </div>

               <div className="form-section-content">
                    <label className="form-label">
                      Transhipment
                      <span className="ml-1 text-red-500">*</span>
                    </label>
                    <Select
                      name="transhipment_shipment"
                      value={lcFormData.transhipment_shipment}
                      onChange={handleDataChange}
                      required
                    >
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                    </Select>
               </div>

               <div className="form-section-content">
                    <label className="form-label">Place of Taking in Charge/ Dispatch</label>
                    <input
                      type="text"
                      className="form-input"
                      name="place_of_Charge"
                      value={lcFormData.place_of_Charge}
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Port of Loading</label>
                    <input
                      type="text"
                      className="form-input"
                      name="port_of_loading"
                      value={lcFormData.port_of_loading}
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Port of Discharge</label>
                    <input
                      type="text"
                      className="form-input"
                      name="port_of_discharge"
                      value={lcFormData.port_of_discharge}
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Place of Final Destination</label>
                    <input
                      type="text"
                      className="form-input"
                      name="place_of_final_destination"
                      value={lcFormData.place_of_final_destination}
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Latest Date of Shipment</label>
                    <input
                      type="date"
                      className="form-input"
                      name="latest_date_of_shipment"
                      value={lcFormData.latest_date_of_shipment}
                      onChange={handleDataChange}
                    />
                  </div>


                  <div className="form-section-content">
                    <label className="form-label">Custom Entry Point</label>
                    <input
                      type="text"
                      className="form-input"
                      name="custom_entry_point"
                      value={lcFormData.custom_entry_point}
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">In Transit To</label>
                    <input
                      type="text"
                      className="form-input"
                      name="in_transit_to"
                      value={lcFormData.in_transit_to}
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Shipment Period</label>
                    <input
                      type="text"
                      className="form-input"
                      name="shipment_period"
                      value={lcFormData.shipment_period}
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Period of Presentation</label>
                    <input
                      type="text"
                      className="form-input"
                      name="period_of_presentation"
                      value={lcFormData.period_of_presentation}
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">
                      Shipment Mode
                      <span className="ml-1 text-red-500">*</span>
                    </label>
                    <Select
                      name="shipment_mode"
                      value={lcFormData.shipment_mode}
                      onChange={handleDataChange}
                      required
                    >
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                    </Select>
                  </div>


               {/* Goods and Services Details*/}

               <div className="form-section-content">
                    <label className="form-label">Delivery Terms</label>
                    <input
                      type="text"
                      className="form-input"
                      name="delivery_term"
                      value={lcFormData.delivery_term}
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">
                     Mode of Transport
                      <span className="ml-1 text-red-500">*</span>
                    </label>
                    <Select
                      name="mode_of_transport"
                      value={lcFormData.mode_of_transport}
                      onChange={handleDataChange}
                      required
                    >
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                      <option value="select">Select</option>
                    </Select>
                  </div>























            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default LCIssuanceForm;