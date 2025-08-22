import React, { useState } from "react";
import Logo from "../assets/logo.png";
import ExistingBorrowingArrangement from "./SMETableandForm/ExistingBorrowingArrangement";
import PGTable from "./SMETableandForm/PGTable";
import CGTable from "./SMETableandForm/CGTable";
import { useLocation, useNavigate } from "react-router-dom";
import OnboardingDocument from "./OnboardingDocument";
import { useEffect } from "react";
const SMEForm = () => {
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);

  const navigate = useNavigate(); // Initialize useNavigate


  const [smeData, setSmeData] = useState({
    // Lead Information
    lead_status: "",
    group_obligor_code: "",
    email: "",
    product_type: "",
    loan_amount: "",
    client_code: "",
    client_type: "",
    client_name: "",
    experience_in_years: "",
    funded_amount: "",
    follow_up_date: "",
    client_account_no: "",
    exposure_type: "",
    name_of_key_person: "",
    proposal_type: "",
    non_funded_amount: "",
    qcsrm_name: "",
    group_name: "",
    key_person_contact_no: "",
    segment: "",
    total_amount: "",
    crm_name: "",
    customer_relation: "",
    company_cif_id: "12345",

    // Loan Information
    application_date: "",
    swap: false,
    document_type: "",
    swapping_bank: "",
    data_xvnd: "",

    // // Personal Details
    // personal_details: "",
    // client_profilling_section: "",
    // age: "",
    // ownership_of_residence: "",
    // date_of_birth: "",
    // background_of_applicant: "",
    // relationship_with_bank: "",

    // // Business Details
    // business_details: "",

    // // Institution Client
    // business_operation: "",
    // registered_body: "",
    // registration_no: "",
    // firm_registration_expiry_date_ad: "",
    // registered_district: "",
    // registration_address: "",
    // pan_no: "",
    // pan_registration_district: "",
    // business_incorporation: "",
    // industry_classification_based_on_capital: "",
    // firm_registration_expiry_date_bs: "",
    // registered_municipality: "",
    // communication_address_same_as_registration_address: false,
    // communication_address: "",
    // pan_registration_date_ad: "",
    // is_the_company_registered_under_vat: false,

    // // Information of the Company/Firm
    // business_nature: "",
    // business_objective: "",
    // business_activity: "",
    // management: "",
    // experience_of_proprietershareholderpartner: "",
    // supplier_information: "",
    // buyer_information: "",
    // business_capacity: "",
    // business_prospect_and_possibility: "",
    // key_person_title: "",
  });

  const location = useLocation();
  const editSMERowData = location.state?.editSMERowData || null;
  
    useEffect(() => {
      if (editSMERowData) {
        setSmeData({
          ...smeData,
          ...editSMERowData,
        });
      }
    }, [editSMERowData]); // Dependency: Runs when editLcRowData changes
  

  const handleDataChange = (e) => {
    const { name, value, checked, type, files } = e.target;

    //Handling the states of all checkbox buttons
    // const exclusivityMap = {
    //   // Tenue/Payment Terms
    //   custom_sight: [
    //     "custom_usance",
    //     "custom_mixed_payment",
    //     "custom_differed_payment",
    //   ],
    //   custom_usance: [
    //     "custom_sight",
    //     "custom_mixed_payment",
    //     "custom_differed_payment",
    //   ],

    //   custom_mixed_payment: [
    //     "custom_sight",
    //     "custom_usance",
    //     "custom_differed_payment",
    //   ],
    //   custom_differed_payment: [
    //     "custom_sight",
    //     "custom_usance",
    //     "custom_mixed_payment",
    //   ],

    //   // Partial Shipment
    //   custom_allowed: ["custom_not_allowed"],
    //   custom_not_allowed: ["custom_allowed"],

    //   // Transshipment
    //   custom_allow: ["custom_now_allow"],
    //   custom_now_allow: ["custom_allow"],

    //   // TT Reimbursement
    //   custom_reim_allow: ["custom_reim_not_allow"],
    //   custom_reim_not_allow: ["custom_reim_allow"],

    //   // Confirmation Status
    //   custom_without: ["custom_may_add", "custom_add"],
    //   custom_may_add: ["custom_without", "custom_add"],
    //   custom_add: ["custom_without", "custom_may_add"],

    //   // Charges
    //   custom_applicant: ["custom_beneficiary"],
    //   custom_beneficiary: ["custom_applicant"],

    //   // Bank charges inside Nepal
    //   custom_appli: ["custom_bene"],
    //   custom_bene: ["custom_appli"],

    //   // Outside Nepal
    //   custom_app: ["custom_ben", "custom_othr"],
    //   custom_ben: ["custom_app", "custom_othr"],
    //   custom_othr: ["custom_app", "custom_ben"],
    // };

    setSmeData((prevState) => {
      const SMEFormData = {
        ...prevState,
        [name]:
          type === "checkbox"
            ? checked
            : type === "file"
            ? files[0] // Convert FileList to a standard array
            : value,
      };

      // Handle exclusivity
      // if (exclusivityMap[name]) {
      //   exclusivityMap[name].forEach((field) => {
      //     updatedOnBoardingFormData[field] = false; // Deselect exclusive counterpart(s)
      //   });
      // }

      console.log(SMEFormData);
      return SMEFormData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = `http://192.168.10.3/api/resource/SME`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `f8f1e1014a48b81:80cdf3e4ce12e94`, // Add prefix if needed
          credentials: "omit",
        },
        body: JSON.stringify(smeData),
      });

      if (!response.ok) {
        const errorText = await response.text(); // Get the response text for debugging
        throw new Error(
          `Failed to submit the data: ${response.status} ${errorText}`
        );
      }

      const data = await response.json();
      console.log("Form created:", data);
      alert(
        "Data has been successfully pushed to BPM with the Application Number: LOS-6328"
      );
      navigate("/onlinelc/lendsmart/sme", { replace: true });
    } catch (error) {
      console.error("Error submitting form:", error);
      setError(error.message);
    }
  };

  // const [childData, setChildData] = useState({})
  // const handleChildData = (data) => {
  //   setChildData(data);
  //   console.log('Data received from child:', data);
  // };

  const handleCIFData = () => {
    const data = {
      // Lead Information
      lead_status: "",
      group_obligor_code: "",
      email: "info@abc.com.np",
      product_type: "",
      loan_amount: "",
      client_code: "",
      client_type: "",
      client_name: "ABC PVT LTD",
      experience_in_years: "9",
      funded_amount: "",
      follow_up_date: "",
      client_account_no: "0270069648200019",
      exposure_type: "",
      name_of_key_person: "Jonathan Shrestha",
      non_funded_amount: "",
      qcsrm_name: "",
      group_name: "",
      key_person_contact_no: "9849094439",
      segment: "",
      total_amount: "20000000",
      crm_name: "",
      customer_relation: "EXISTING",
      company_cif_id: "12345",
    };
    setSmeData({
      ...smeData,
      ...data,
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="form-container">
          {/* Form Title Section  */}
          <div className="form-title">
            {/* Title Heading */}
            <h1 className="form-heading">SME Form</h1>
            {/* Subheading with Logo and Text */}
            <div className="form-sub-heading">
              <img src={Logo} alt="Global Logo" className="w-12 h-12" />
              <h2>Welcome to Nepal ABC Bank SME Form</h2>
            </div>
          </div>
          {/* Horizontal Line */}
          <hr className="horizontal-line" />

          {/* Lead Information  */}
          <div className="form-section">
            <h3 className="form-section-title">Lead Information</h3>

            <div className="form-section-content-container-three">
              <div className="form-section-content">
                <label className="form-label">Customer Relation
                <span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  className="form-select"
                  name="customer_relation"
                  value={smeData.customer_relation}
                  onChange={handleDataChange}
                  required
                >
                  <option value="" disabled>Select</option>
                  <option value="EXISTING">EXISTING</option>
                  <option value="NON-EXISTING">NON-EXISTING</option>
                </select>
              </div>

              {smeData.customer_relation == "EXISTING" ? (
                <div className="form-section-content">
                  <label htmlFor="" className="form-label">
                    CIF ID
                  </label>
                  <input
                    type="text"
                    placeholder=""
                    className="form-input"
                    name="company_cif_id"
                    value={smeData.company_cif_id}
                    onChange={handleDataChange}
                  />
                </div>
              ) : (
                <div className="form-section-content"></div>
              )}
              {/* Empty DIV  */}
              {smeData.customer_relation == "EXISTING" &&
              smeData.company_cif_id == "12345" ? (
                <div className="form-section-content flex justify-center align-middle">
                  <button
                    type="button"
                    className="table-edit-button self-center h-[40px]"
                    onClick={handleCIFData}
                  >
                    Fetch Data
                  </button>
                </div>
              ) : (
                <div className="form-section-content"></div>
              )}
            </div>
            <div className="form-section-content-container-three pt-0">
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Client Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Client's Full Name"
                  name="client_name"
                  value={smeData.client_name}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Name of Key Person
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Key Person's Name"
                  name="name_of_key_person"
                  value={smeData.name_of_key_person}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Key Person Contact Number
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., +97112345678"
                  name="key_person_contact_no"
                  value={smeData.key_person_contact_no}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Email
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter Email Address"
                  name="email"
                  value={smeData.email}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Experience in Years
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., 5"
                  name="experience_in_years"
                  value={smeData.experience_in_years}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">Proposal Type
                <span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  class="form-select"
                  name="proposal_type"
                  value={smeData.proposal_type}
                  onChange={handleDataChange}
                  required
                >
                  <option value="" disabled>
                    Select Proposal Type
                  </option>
                  <option value="New">New</option>
                  <option value="Renewal">Renewal</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Total Amount
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter Total Amount (in AED)"
                  name="total_amount"
                  value={smeData.total_amount}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Client Account Number
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter Client Account Number"
                  name="client_account_no"
                  value={smeData.client_account_no}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>

          {/* Loan Information  */}
          <div className="form-section">
            <h3 className="form-section-title">Loan Information</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Application Date
                </label>
                <input
                  type="date"
                  className="form-input"
                  name="application_date"
                  value={smeData.application_date}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">Document Type</label>
                <select
                  class="form-select"
                  name="document_type"
                  value={smeData.document_type}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>
                    Select
                  </option>
                  <option value=" Abridged Credit Memorandum ">
                    Abridged Credit Memorandum (ACM)
                  </option>
                  <option value=" Board Credit Memorandum">
                    Board Credit Memorandum (BCM)
                  </option>
                  <option value="  Board Diary Note">
                    Board Diary Note (BDN)
                  </option>
                  <option value="Board Investment Memorandum ">
                    Board Investment Memorandum (BIM)
                  </option>
                  <option value="Diary Note">Diary Note (DN)</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Swap ?</label>
                <select
                  class="form-select"
                  name="swap"
                  value={smeData.swap}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>Select</option>
                  <option value="PREDISBURMENT">YES - PREDISBURSEMENT</option>
                  <option value="DISBURSEMENT AFTER">
                    DISBURSEMENT AFTER MORTAGE
                  </option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Swapping Bank
                </label>
                <input
                  type="text"
                  className="form-input"
                  name="swapping_bank"
                  value={smeData.swapping_bank}
                  onChange={handleDataChange}
                />
              </div>
            </div>

            <div className="form-section-content-container-single pt-0">
              <ExistingBorrowingArrangement />
            </div>
          </div>

          {/* Business Details */}
          <div className="form-section">
            <h3 className="form-section-title">Business Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Business Operation</label>
                <select
                  class="form-select"
                  name="business_operation"
                  value={smeData.business_operation}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>Select</option>
                  <option value="EXISTING">EXISTING</option>
                  <option value="NEW">NEW</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Business Incorporation</label>
                <select
                  class="form-select"
                  name=""
                  value={smeData.data}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>Select</option>
                  <option value="PRIVATE LIMITED">PRIVATE LIMITED</option>
                  <option value="PUBLIC LIMITED">PUBLIC LIMITED</option>
                  <option value="JOINT VENTURE">JOINT VENTURE</option>
                  <option value="SOLE PROPRIETORSHIP">
                    SOLE PROPRIETORSHIP
                  </option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Registered body</label>
                <select
                  class="form-select"
                  name=""
                  value={smeData.data}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>Select</option>
                  <option value="COMPANY">COMPANY</option>
                  <option value="JOINT VENTURE">JOINT VENTURE</option>
                  <option value="NGO">NGO</option>
                  <option value="SELF-HELP GROUP">SELF-HELP GROUP</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Industry Classification (Based on Capital)
                </label>
                <select
                  class="form-select"
                  name=""
                  value={smeData.data}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>Select</option>
                  <option value="MICRO">MICRO</option>
                  <option value="SMALL">SMALL</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="LARGE">LARGE</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Registration Number
                </label>
                <input
                  type="text"
                  className="form-input"
                  name=""
                  value={smeData.data}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Registration Date (AD)
                </label>
                <input
                  type="date"
                  className="form-input"
                  name=""
                  value={smeData.data}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Firm Registration Expiry Date (AD)
                </label>
                <input
                  type="date"
                  className="form-input"
                  name=""
                  value={smeData.data}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">Registration Address</label>
                <input
                  class="form-input"
                  name=""
                  value={smeData.data}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-checkbox-group mb-0">
                <input type="checkbox" onChange={handleDataChange} />
                <label
                  className="form-label"
                  style={{ padding: "1rem", margin: "0px" }}
                >
                  Communication Address same as Registration Address
                </label>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Communication Address
                </label>
                <input
                  type="text"
                  className="form-input"
                  name=""
                  value={smeData.data}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Is the company registered under VAT?
                </label>
                <select
                  class="form-select"
                  name=""
                  value={smeData.data}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>Select</option>
                  <option value="EXISTING">EXISTING</option>
                  <option value="NON-EXISTING">NON-EXISTING</option>
                  <option value="REGISTERED">REGISTERED</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">
              Details of Proprietor / Promoter / Personal Guarantor / Partner
            </h3>
            <div className="form-section-content-container-single">
              <PGTable />
            </div>
            <div className="form-section-content-container-single pt-0">
              <CGTable />
            </div>
          </div>
          <div className="form-section">
            <OnboardingDocument />
          </div>

          {/* Button Section  */}
          <div className="form-buttons">
            <button className="form-button submit-button" type="submit">
              Submit
            </button>
            <button className="form-button save-button" type="button">
              Save as Draft
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default SMEForm;
