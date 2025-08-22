import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import OnBoardingBeneficialTable from "./onboardingTableAndDialogBox/OnBoardingBeneficialTable";
import OnBoardingShareHolderTable from "./onboardingTableAndDialogBox/OnBoardingShareHolderTable";
import OnboardingDocument from "./OnboardingDocument";

const OnboardingRegistration = () => {
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);

  const navigate = useNavigate();

  const [onBoardingData, setOnBoardingData] = useState({
    // Application details
    customer_relation: "",
    name_of_organization: "",
    name_of_organization_nepali: "",
    currency: "",
    date_of_establishment: "",
    website: "",
    company_cif_id: "12345",
    nature_of_business: "",
    purpose_of_account: "",
    constitution: "",
    key_contact_person: "",
    rm_id: "",

    // company_cif_id: "",
    // purpose_of_account: "",
    // key_contact_person: "",

    // nature_of_business: "",
    // constitution: "",
    // rm_id: "",

    // // Registered address
    // registered_country: "",
    // custom_foreign_state: "",
    // street_tole: "",
    // cell_number: "",

    // foreign_vdc_municipality: "",
    // house_number: "",
    // contact_number: "",
    // email: "",
    // is_contact_address_same_as_above: false,
    // is_the_head_office_address_same_as_contact_address: false,

    // foreign_city_district: "",
    // ward_number: "",
    // use_this_mobile_number_for_omni_channel: false,

    // // Head office address
    // head_country: "",
    // foreign_state: "",
    // street_tole_custom: "",

    // foreign_vdcmunicipality: "",
    // head_house_number: "",

    // foreign_citydistrict: "",
    // ward__number: "",

    // // SMS and email address
    // mobile_number: "",
    // custom_sms_email_address: "",

    // // Registration details
    // registration_number: "",
    // registered_document: "",
    // registered_office: "",
    // select_uoce: "",
    // registered_cityfor_foreign: "",
    // document_issued_date: "",

    // // PAN details
    // panvat_number: "",
    // pan_place_of_issue: "",
    // pan_date_of_issue: "",
    // pan_country_of_issue: "",
    // pan_place_of_issue_for_foreign: "",
    // pan_id_issued_organization: "",

    // do_you_have_shareholder_in_organization: false,

    // //Beneficial Owner and Shareholder detaile
    // beneficialDetails: [],
    isShareHolder: false,
    // shareHolderDetails: [],

    // // Company details
    // number_of_branches: "",
    // source_of_funds: "",
    // special_instruction_any: "",
    // address_of_branches: "",
    // operation_mode: "",

    // // Other information details
    // annual_income: "",
    // anticipated_no_of_transaction_per_year: "",
    // non_residential_account: false,
    // do_you_have_more_than_one_directorssignatories: false,
    // anticipated_transactions_amount_per_year: "",
    // audited_financial_of_last_fiscal_year_submitted: false,
    // interest_tax_exempted: false,

    // for_multiple_directorssignatures: false,

    // // Customer relationship
    // customer_relationship: "",
    // salutation: "",
    // middle_name: "",
    // father_name: "",
    // grand_fathers_name: "",
    // nationality: "",
    // cif_id: "",
    // position: "",
    // first_name: "",
    // full_name_in_nepali: "",
    // last_name: "",
    // mother_name: "",
    // spouse_name: "",

    // // Permanent address
    // country: "",
    // custom: "",
    // permanent_district_free: "",
    // permanent_province_free: "",
    // custom_permanent_house_number: "",
    // custom_permanent_ward_number: "",
    // custom_e: "",
    // custom_permanent_mobile_number: "",
    // custom_permanent_homephone_landline: "",
    // custom_permanent_officephone_landline: "",
    // custom_permanent_email_address: "",

    // custom_present_country: "",
    // vdcmunicipality_free: "",
    // custom_present_permanent_district: "",
    // custom_permanent_province: "",
    // custom_present_house_address: "",
    // custom_present_ward_number: "",
    // custom_present_street_tole: "",
    // custom_present_mobile_number: "",
    // custom_present_homephone_landline: "",
    // custom_present_officephone_landline: "",
    // custom_present_email_address: "",

    // // Identification details
    // marital_status: "",
    // date_of_birthad: "",
    // type_of_id: "",
    // place_of_issue_citizen: "",
    // passport_no: "",
    // current_associationorganization: "",
    // address: "",
    // date_of_issue: "",
    // gender: "",
    // date_of_birth_bs: "",
    // citizenship_no: "",
    // date_of_issue_citizen: "",
    // issued_organization: "",
    // reference_no: "",
    // issued_district: "",
    // expiry_date: "",

    // // Education and other details
    // occupation: "",

    // // Document attached checklist
    // account_opening_form: "",
    registered_district: "",
    multipleDirectories: "",
  });

  const location = useLocation();
  const editOnBoardingRowData = location.state?.editOnBoardingRowData || null;

  useEffect(() => {
    if (editOnBoardingRowData) {
      setOnBoardingData({
        ...onBoardingData,
        ...editOnBoardingRowData,
      });
    }
  }, [editOnBoardingRowData]); // Dependency: Runs when editLcRowData changes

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

    setOnBoardingData((prevState) => {
      const updatedOnBoardingFormData = {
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

      console.log(updatedOnBoardingFormData);
      return updatedOnBoardingFormData;
    });
  };

  const uploadFile = async (file) => {
    const fileUploadFormData = new FormData();
    fileUploadFormData.append("file", file);
    fileUploadFormData.append("is_private", 0);

    const url = `http://192.168.10.3/api/method/upload_file?nocache=${new Date().getTime()}`; // Prevent caching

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
      return fileData.message.file_url; // Return the file URL
    } catch (error) {
      console.error("Error uploading file:", error);
      throw error; // Re-throw for handling in `handleSubmit`
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare document URLs for submission if file uploads are involved
    const documentUrls = {};
    if (file) {
      try {
        const uploadedFileUrl = await uploadFile(file);
        documentUrls.uploadedFile = uploadedFileUrl;
      } catch (error) {
        setError("File upload failed. Please try again.");
        return;
      }
    }

    const create_corporate_url =
      "http://192.168.10.3/api/resource/Corporate Onboarding Accounts";
    const authorizationToken = "Bearer f8f1e1014a48b81:80cdf3e4ce12e94"; // Replace with secure token handling

    try {
      const response = await fetch(create_corporate_url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `f8f1e1014a48b81:80cdf3e4ce12e94`, // Add prefix if needed
          credentials: "omit",
        },
        body: JSON.stringify(onBoardingData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Failed to submit data: ${response.status} ${errorText}`
        );
      }

      const data = await response.json();
      console.log("Corporate account created:", data);
      alert(
        "Data has been successfully pushed to BPM with the Application Number: Onboarding-10566"
      );
      navigate("/onlinelc/onboarding", { replace: true });
    } catch (error) {
      console.error("Error submitting form:", error);
      setError("Submission failed. Please check your data and try again.");
    }
  };

  const handleBeneficialOwnerDetails = (data) => {
    setOnBoardingData({
      ...onBoardingData,
      beneficialDetails: data,
    });
  };

  const handleShareHolderDetails = (data) => {
    setOnBoardingData({
      ...onBoardingData,
      shareHolderDetails: data,
    });
  };

  const handleCIFData = () => {
    const data = {
      customer_relation: "NON-EXISTING",
      name_of_organization: "ABC PVT LTD",
      nature_of_business: "MANUFACTURING",
      currency: "USD",
      purpose_of_account: "TRANSACTIONAL",
      date_of_establishment: "2024-12-17",
      constitution: "PRIVATE LIMITED",
      key_contact_person: "Jonathan Shrestha",
      website: "abc.com.np",
    };
    setOnBoardingData({
      ...onBoardingData,
      ...data,
    });
  };
  const handleRegistration = () => {
    const data = {
      registration_number: "125465245",
    };
    setOnBoardingData({
      ...onBoardingData,
      ...data,
    });

    const message = {
      msg: "Below are the details for the registration number: 098765-01",
      "company Name": "ABC PVT LTD",
      "Registration Address": "kathmandu-32",
    };

    // Format the object into a string
    const formattedMessage =
      `${message.msg}\n` +
      `Company Name: ${message["company Name"]}\n` +
      `Registration Address: ${message["Registration Address"]}`;

    alert(formattedMessage);

    // alert(
    //   {
    //     "msg": "Below are the details for the registration number: 098765-01",
    //     "company Name": "ABC PVT LTD",
    //     "Registration Address": "kathmandu-32"
    //   })
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="form-container">
          {/* Form Title Section  */}
          <div className="form-title">
            {/* Title Heading */}
            <h1 className="form-heading">Corporate OnBoarding Form</h1>
            {/* Subheading with Logo and Text */}
            <div className="form-sub-heading">
              <img src={Logo} alt="Global Logo" className="w-12 h-12" />
              <h2>Welcome to CAS Bank Corporate Onboarding Form</h2>
            </div>
          </div>
          {/* Horizontal Line */}
          <hr className="horizontal-line" />

          {/* Applicant Details  */}
          <div className="form-section">
            <h3 className="form-section-title">Applicant Details</h3>

            {/* Applicant Details  */}
            <div className="form-section-content-container-three">
              <div className="form-section-content">
                <label className="form-label">Customer Relation
                <span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  className="form-select"
                  name="customer_relation"
                  value={onBoardingData.customer_relation}
                  onChange={handleDataChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="EXISTING">EXISTING</option>
                  <option value="NON-EXISTING">NON-EXISTING</option>
                </select>
              </div>

              {onBoardingData.customer_relation == "EXISTING" ? (
                <div className="form-section-content">
                  <label htmlFor="" className="form-label">
                    Company CIF ID
                  </label>
                  <input
                    type="text"
                    placeholder=""
                    className="form-input"
                    name="company_cif_id"
                    value={onBoardingData.company_cif_id}
                    onChange={handleDataChange}
                  />
                </div>
              ) : (
                <div className="form-section-content"></div>
              )}

              {/* Empty DIV  */}
              {onBoardingData.customer_relation == "EXISTING" &&
              onBoardingData.company_cif_id == "12345" ? (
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
                <div className="form-section-content flex justify-center align-middle">
                  <button
                    type="button"
                    className="table-edit-button self-center h-[40px]"
                    onClick={handleCIFData}
                  >
                    Fetch Data
                  </button>
                </div>
              )}

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Name of Organization
                  <span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="ABC PVT LTD"
                  className="form-input"
                  name="name_of_organization"
                  value={onBoardingData.name_of_organization}
                  onChange={handleDataChange}
                  required
                />
              </div>

              {/* <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Name of Organization (Nepali)
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  name="name_of_organization_nepali"
                  value={onBoardingData.name_of_organization_nepali}
                  onChange={handleDataChange}
                />
              </div> */}

              <div className="form-section-content">
                <label className="form-label">Nature of Business
                <span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  className="form-select"
                  name="nature_of_business"
                  value={onBoardingData.nature_of_business}
                  onChange={handleDataChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="SCHOOL">SCHOOL</option>
                  <option value="MANUFACTURING">MANUFACTURING</option>
                  <option value="BUSINESS TRADING">BUSINESS TRADING</option>
                  <option value="COLLEGE">COLLEGE</option>
                  <option value="BANK">BANK</option>
                  <option value="FINANCE">FINANCE</option>
                  <option value="CO-OPERATIVES">CO-OPERATIVES</option>
                  <option value="STOCK BROKER">STOCK BROKER</option>
                  <option value="GAMBLING">GAMBLING</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Currency</label>
                <select
                  className="form-select"
                  name="currency"
                  value={onBoardingData.currency}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="USD">USD</option>
                  <option value="INR">INR</option>
                  <option value="AED">AED</option>
                  <option value="NPR">NPR</option>
                  <option value="CAD">CAD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Purpose of Account</label>
                <select
                  className="form-select"
                  name="purpose_of_account"
                  value={onBoardingData.purpose_of_account}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="INVESTMENT">INVESTMENT</option>
                  <option value="REMITTANCE">REMITTANCE</option>
                  <option value="BANK GUARANTEE">BANK GUARANTEE</option>
                  <option value="GOLD PURCHASE">GOLD PURCHASE</option>
                  <option value="LOAN">LOAN</option>
                  <option value="TRANSACTIONAL">TRANSACTIONAL</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Constitution</label>
                <select
                  className="form-select"
                  name="constitution"
                  value={onBoardingData.constitution}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="PRIVATE LIMITED">PRIVATE LIMITED</option>
                  <option value="TRUST">TRUST</option>
                  <option value="PARTNERSHIP COMPANY">
                    PARTNERSHIP COMPANHY
                  </option>
                  <option value="FOREIGN ENTERPRISE">FOREIGN ENTERPRISE</option>
                  <option value="GOVERNMENTAL ENTERPRISE">
                    GOVERNMENTAL ENTERPRISE
                  </option>
                  <option value="PATNERSHIP">PATNERSHIP</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Date of Establishment (AD)
                </label>
                <input
                  type="date"
                  className="form-input"
                  name="date_of_establishment"
                  value={onBoardingData.date_of_establishment}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Key Contact Person
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="John Doe"
                  name="key_contact_person"
                  value={onBoardingData.key_contact_person}
                  onChange={handleDataChange}
                />
              </div>

              {/* <div className="form-section-content">
                <label className="form-label">Rm ID</label>
                <select
                  className="form-select"
                  name="rm_id"
                  value={onBoardingData.rm_id}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="NABIN BIST">NABIN BIST</option>
                  <option value="RAM KRISHNA SHARMA">RAM KRISHNA SHARMA</option>
                </select>
              </div> */}

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Website
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="www.abc.com"
                  name="website"
                  value={onBoardingData.website}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>

          {/* Registered Address  */}
          <div className="form-section">
            <h3 className="form-section-title">Registered Address</h3>
            <div className="form-section-content-container-three">
              <div className="form-section-content">
                <label className="form-label">Registered Country</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="UAE">United Arab Emirates</option>
                  <option value="NEPAL">NEPAL</option>
                  <option value="SAUDI">Saudi Arabia</option>
                  <option value="QATAR">Qatar</option>
                  <option value="OMAN">Oman</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Municipality/Area
                </label>
                <input
                  type="text"
                  placeholder="Enter Municipality or Area"
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">City/District</label>
                <select className="form-select">
                  <option value="">Select</option>
                  <option value="DUBAI">Dubai</option>
                  <option value="KATHMANDU">KATHMANDU</option>
                  <option value="ABU DHABI">Abu Dhabi</option>
                  <option value="SHARJAH">Sharjah</option>
                  <option value="AJMAN">Ajman</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Ward Number</label>
                <input
                  type="number"
                  placeholder="Enter Ward Number"
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Street Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Street Name"
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Building/Apartment Number
                </label>
                <input
                  type="text"
                  placeholder="Enter Building or Apartment Number"
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Telephone Number
                </label>
                <input
                  type="number"
                  placeholder="Enter Telephone Number"
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Mobile Code
                </label>
                <input
                  type="text"
                  placeholder="e.g., +971"
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Mobile Number
                </label>
                <input
                  type="number"
                  placeholder="Enter Mobile Number"
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="abc@gmail.com"
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>
            </div>

            <div className="form-section-content-container pt-0 pb-0">
              <div className="form-checkbox-group">
                <input type="checkbox" onChange={handleDataChange} />
                <label
                  className="form-label"
                  htmlFor="teleTransmission"
                  style={{ padding: "1rem", margin: "0px", gap: "0" }}
                >
                  Is Contact Address same as above?
                </label>
              </div>
              <div className="form-checkbox-group">
                <input type="checkbox" onChange={handleDataChange} />
                <label
                  className="form-label"
                  htmlFor="teleTransmission"
                  style={{ padding: "1rem", margin: "0px", gap: "0" }}
                >
                  Use this Mobile Number for Omni Channel
                </label>
              </div>
            </div>
          </div>

          {/* Contact Address  */}
          <div className="form-section">
            <h3 className="form-section-title">Contact Address</h3>
            <div className="form-section-content-container-three">
              {/* Current Country */}
              <div className="form-section-content">
                <label className="form-label">Country</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="nepal">Nepal</option>
                  <option value="india">India</option>
                  <option value="china">China</option>
                  <option value="usa">USA</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Foreign VDC/Municipality */}
              <div className="form-section-content">
                <label className="form-label">VDC/ Municipality</label>
                <input
                  type="text"
                  placeholder="Enter VDC or Municipality"
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              {/* Foreign City/District */}
              <div className="form-section-content">
                <label className="form-label">City/District</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="kathmandu">Kathmandu</option>
                  <option value="pokhara">Pokhara</option>
                  <option value="delhi">Delhi</option>
                  <option value="beijing">Beijing</option>
                  <option value="newyork">New York</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Foreign State */}
              <div className="form-section-content">
                <label className="form-label">State</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="bagmati">Bagmati</option>
                  <option value="uttarpradesh">Uttar Pradesh</option>
                  <option value="texas">Texas</option>
                  <option value="hunan">Hunan</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Street/Tole */}
              <div className="form-section-content">
                <label className="form-label">Street Name</label>
                <input
                  type="text"
                  placeholder="Enter Street/Tole"
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              {/* House Number */}
              <div className="form-section-content">
                <label className="form-label">House Number</label>
                <input
                  type="text"
                  placeholder="Enter House Number"
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              {/* Ward Number */}
              <div className="form-section-content">
                <label className="form-label">Ward Number</label>
                <input
                  type="text"
                  placeholder="Enter Ward Number"
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              {/* Head Office Same as Contact Address */}
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  id="sameAsContact"
                  onChange={handleDataChange}
                />
                <label
                  htmlFor="sameAsContact"
                  className="form-label"
                  style={{ padding: "1rem", margin: "0px", gap: "0" }}
                >
                  Is the Head Office Same as Contact Address?
                </label>
              </div>

              {/* Head Office Same as Registered Address */}
              <div className="form-checkbox-group">
                <input
                  type="checkbox"
                  id="sameAsRegistered"
                  onChange={handleDataChange}
                />
                <label
                  htmlFor="sameAsRegistered"
                  className="form-label"
                  style={{ padding: "1rem", margin: "0px", gap: "0" }}
                >
                  Is the Head Office Same as Registered Address?
                </label>
              </div>
            </div>
          </div>

          {/* Head Office Address  */}
          <div className="form-section">
            <h3 className="form-section-title">Head Office Address</h3>
            <div className="form-section-content-container-three">
              {/* Head Country */}
              <div className="form-section-content">
                <label className="form-label">Head Country</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="nepal">Nepal</option>
                  <option value="india">India</option>
                  <option value="china">China</option>
                  <option value="usa">USA</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Foreign VDC/Municipality */}
              <div className="form-section-content">
                <label className="form-label">VDC/ Municipality</label>
                <input
                  type="text"
                  placeholder="Enter VDC or Municipality"
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              {/* Foreign City/District */}
              <div className="form-section-content">
                <label className="form-label">City/District</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="kathmandu">Kathmandu</option>
                  <option value="pokhara">Pokhara</option>
                  <option value="delhi">Delhi</option>
                  <option value="beijing">Beijing</option>
                  <option value="newyork">New York</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Foreign State */}
              <div className="form-section-content">
                <label className="form-label">State</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="bagmati">Bagmati</option>
                  <option value="uttarpradesh">Uttar Pradesh</option>
                  <option value="texas">Texas</option>
                  <option value="hunan">Hunan</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* House Number */}
              <div className="form-section-content">
                <label className="form-label">House Number</label>
                <input
                  type="text"
                  placeholder="Enter House Number"
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              {/* Ward Number */}
              <div className="form-section-content">
                <label className="form-label">Ward Number</label>
                <input
                  type="text"
                  placeholder="Enter Ward Number"
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              {/* Street/Tole */}
              <div className="form-section-content">
                <label className="form-label">Street/Tole</label>
                <input
                  type="text"
                  placeholder="Enter Street/Tole"
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>

          {/* Registration Details  */}
          <div className="form-section">
            <h3 className="form-section-title">Registration Details</h3>

            {/* Applicant Details  */}
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Registration Number
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  value={onBoardingData.registration_number}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-section-content flex justify-center align-middle">
                <button
                  type="button"
                  className="table-edit-button self-center h-[30px]"
                  onClick={handleRegistration}
                >
                  Check Registration Number Details
                </button>
              </div>

              <div className="form-section-content">
                <label className="form-label">Registration Issue Country</label>
                <select
                  className="form-select"
                  value={onBoardingData.pan_country_of_issue}
                  onChange={(e) =>
                    setOnBoardingData({
                      ...onBoardingData,
                      pan_country_of_issue: e.target.value,
                    })
                  }
                >
                  <option value="">Select</option>
                  <option value="Nepal">Nepal</option>
                  <option value="United State">United States</option>
                  <option value="United Arab Emirates">
                    United Arab Emirates
                  </option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Registration District</label>
                <select
                  className="form-select"
                  value={onBoardingData.registered_office}
                  onChange={(e) =>
                    setOnBoardingData({
                      ...onBoardingData,
                      registered_district: e.target.value,
                    })
                  }
                >
                  <option value="">Select</option>
                  <option value="Kathmandu">Kathmandu</option>
                  <option value="Pokhara">Pokhara</option>
                  <option value="Biratnagar">Biratnagar</option>
                  <option value="Lalitpur">Lalitpur</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Registered City</label>
                <select
                  className="form-select"
                  value={onBoardingData.registered_cityfor_foreign}
                  onChange={(e) =>
                    setOnBoardingData({
                      ...onBoardingData,
                      registered_cityfor_foreign: e.target.value,
                    })
                  }
                >
                  <option value="">Select</option>
                  <option value="New York">New York</option>
                  <option value="KATHMANDU">KATHMANDU</option>
                  <option value="London">London</option>
                  <option value="London">Dubai</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Registered Office</label>
                <select
                  className="form-select"
                  value={onBoardingData.registered_office}
                  onChange={(e) =>
                    setOnBoardingData({
                      ...onBoardingData,
                      registered_office: e.target.value,
                    })
                  }
                >
                  <option value="">Select</option>
                  <option value="Chamber of Commerce">
                    Chamber of Commerce
                  </option>
                  <option value="Department of Commerce">
                    Department of Commerce
                  </option>
                  <option value="Office of Company Registrar">
                    Office of Company Registrar
                  </option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Document Issued Date
                </label>
                <input
                  type="date"
                  placeholder=""
                  className="form-input"
                  value={onBoardingData.document_issued_date}
                  onChange={(e) =>
                    setOnBoardingData({
                      ...onBoardingData,
                      document_issued_date: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>
          {/* Beneficiary and ShareHolder Details  */}
          <div className="form-section">
            <h3 className="form-section-title">
              Beneficiary and ShareHolder Details
            </h3>

            <div className="form-section-content-container-single">
              <OnBoardingBeneficialTable
                onSubmit={handleBeneficialOwnerDetails}
              ></OnBoardingBeneficialTable>
              <div className="form-section-content">
                <label className="form-label">
                  Do you have any shareholders in Organization ?
                </label>
                <select
                  className="form-select"
                  value={onBoardingData.isShareHolder}
                  name="isShareHolder"
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="true">YES</option>
                  <option value="false">NO</option>
                </select>
              </div>
              {onBoardingData.isShareHolder == "true" ? (
                <OnBoardingShareHolderTable
                  onSubmit={handleShareHolderDetails}
                ></OnBoardingShareHolderTable>
              ) : (
                ""
              )}
            </div>
          </div>

          {/* Other Details  */}
          <div className="form-section">
            {/* Company Details  */}
            <h3 className="form-section-title">Other Information Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Number of Branches</label>
                {/* <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select> */}
                <input
                  type="text"
                  name=""
                  id=""
                  className="form-input"
                  placeholder="Enter Number of branches"
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">Address of Branches</label>
                <textarea
                  className="text-area border-2"
                  name=""
                  id=""
                ></textarea>
              </div>

              <div className="form-section-content">
                <label className="form-label">Source of Funds</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="Sales Proceeds">Sales Proceeds</option>
                  <option value="Trust Funds">Trust Funds</option>
                  <option value="Serviced Rendered">Serviced Rendered</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Operation Mode of Account</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="Single">Single</option>
                  <option value="Joint">Joint</option>
                </select>
              </div>
            </div>

            <div className="form-section-content-container-single pt-0">
              {/* <div className="form-section-content">
                <label className="form-label">Special Instructions Any</label>
                <textarea className="text-area" name="" id=""></textarea>
              </div> */}
            </div>
            <div className="form-section-content-container pt-0">
              <div className="form-section-content">
                <label className="form-label">Annual Income</label>
                <input className="form-input" onChange={handleDataChange} />
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Anticipated transactions amount per year
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="Upto 1 Lac">Upto 1 Lac</option>
                  <option value="Above 25 Lacs to 50 Lacs">
                    Above 25 Lacs to 50 Lacs
                  </option>
                  <option value="Above 50 Lacs">Above 50 Lacs</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Anticipated No. of transaction for year
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="Up to 20 transaction">
                    Up to 20 transaction
                  </option>
                  <option value="Above 20 to 50 transaction">
                    Above 20 to 50 transaction
                  </option>
                  <option value="Above 100 transaction">
                    Above 100 transaction
                  </option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Audited Financial of Last Fiscal Year Submitted ?
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Non-Residentail Account</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Interested Tax</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Do you have more than one Directors/Signatories
                </label>
                <select
                  className="form-select"
                  name="multipleDirectories"
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">NO</option>
                </select>
              </div>
            </div>
          </div>

          {/* For Multiple Directors/Signatories */}
          {onBoardingData.multipleDirectories == "Yes" && (
            <>
              <div className="form-section">
                <h3 className="form-section-title">
                  For Multiple Directors/Signatories
                </h3>
                {/* For Multiple Directors/Signatories */}
                <div className="form-section-content-container">
                  <div className="form-section-content">
                    <label className="form-label">Customer Relationship</label>
                    <select className="form-select" onChange={handleDataChange}>
                      <option value="">Select</option>
                      <option value="export">EXPORT LC</option>
                      <option value="import">IMPORT LC</option>
                    </select>
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">CIF ID</label>
                    <input
                      type="text"
                      className="form-input"
                      onChange={handleDataChange}
                    />
                  </div>

                  {/* Empty Div to Fetch Customer Data  */}
                  <div className="form-section-content"></div>

                  <div className="form-section-content">
                    <label className="form-label">Position</label>
                    <select className="form-select" onChange={handleDataChange}>
                      <option value="">Select</option>
                      <option value="export">EXPORT LC</option>
                      <option value="import">IMPORT LC</option>
                    </select>
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Solutation</label>
                    <select className="form-select" onChange={handleDataChange}>
                      <option value="">Select</option>
                      <option value="export">EXPORT LC</option>
                      <option value="import">IMPORT LC</option>
                    </select>
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">First Name</label>
                    <input
                      type="text"
                      className="form-input"
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Middle Name</label>
                    <input
                      type="text"
                      className="form-input"
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Last Name</label>
                    <input
                      type="text"
                      className="form-input"
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Father's Name</label>
                    <input
                      type="text"
                      className="form-input"
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Mother's Name</label>
                    <input
                      type="text"
                      className="form-input"
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">GrandFather's Name</label>
                    <input
                      type="text"
                      className="form-input"
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Spouse Name</label>
                    <input
                      type="text"
                      className="form-input"
                      onChange={handleDataChange}
                    />
                  </div>

                  <div className="form-section-content">
                    <label className="form-label">Nationality</label>
                    <select className="form-select" onChange={handleDataChange}>
                      <option value="">Select</option>
                      <option value="Nepalese">Nepalese</option>
                      <option value="American">American</option>
                      <option value="Emirates">Emirates</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="form-section-wrapper-two">
                {/* Permanent Details  */}
                <div className="form-section">
                  <h3 className="form-section-title">Permanent Address</h3>
                  <div className="form-section-content-container-single pb-0">
                    <div className="form-section-content">
                      <label className="form-label">Country</label>
                      <select
                        className="form-select"
                        onChange={handleDataChange}
                      >
                        <option value="">Select</option>
                        <option value="Nepal">Nepal</option>
                        <option value="India">India</option>
                        <option value="India">United Arab Emirates</option>
                        <option value="United States of America">
                          United States of America
                        </option>
                      </select>
                    </div>

                    <div className="form-section-content">
                      <label className="form-label">VDC/Municipality</label>
                      <input
                        type="text"
                        className="form-input"
                        onChange={handleDataChange}
                      />
                    </div>

                    <div className="form-section-content">
                      <label className="form-label">Permanent District</label>
                      <select
                        className="form-select"
                        onChange={handleDataChange}
                      >
                        <option value="">Select</option>
                        <option value="London">London</option>
                        <option value="Dubai">Dubai</option>
                        <option value="Paris">Paris</option>
                      </select>
                    </div>

                    {/* <div className="form-section-content">
                  <label className="form-label">Permanent Province</label>
                  <select className="form-select" onChange={handleDataChange}>
                    <option value="">Select</option>
                    <option value="export">EXPORT LC</option>
                    <option value="import">IMPORT LC</option>
                  </select>
                </div>
                */}
                  </div>

                  <div className="form-section-content-container pb-0">
                    <div className="form-section-content">
                      <label className="form-label">House Number</label>
                      <input
                        type="text"
                        className="form-input"
                        onChange={handleDataChange}
                      />
                    </div>

                    <div className="form-section-content">
                      <label className="form-label">Ward Number</label>
                      <input
                        type="text"
                        className="form-input"
                        onChange={handleDataChange}
                      />
                    </div>

                    <div className="form-section-content">
                      <label className="form-label">Street/Tole</label>
                      <input
                        type="text"
                        className="form-input"
                        onChange={handleDataChange}
                      />
                    </div>

                    <div className="form-section-content">
                      <label className="form-label">Mobile Number</label>
                      <input
                        type="text"
                        className="form-input"
                        onChange={handleDataChange}
                      />
                    </div>

                    <div className="form-section-content">
                      <label className="form-label">
                        Home Phone (Landline)
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        onChange={handleDataChange}
                      />
                    </div>

                    <div className="form-section-content">
                      <label className="form-label">Office Phone No.</label>
                      <input
                        type="text"
                        className="form-input"
                        onChange={handleDataChange}
                      />
                    </div>
                  </div>

                  <div className="form-section-content-container-single">
                    <div className="form-section-content">
                      <label className="form-label">Email</label>
                      <input
                        type="text"
                        className="form-input"
                        onChange={handleDataChange}
                      />
                    </div>
                  </div>
                </div>

                {/* Temporary Details  */}
                <div className="form-section">
                  <h3 className="form-section-title">Present Address</h3>
                  <div className="form-section-content-container-single pb-0">
                    <div className="form-section-content">
                      <label className="form-label">Country</label>
                      <select
                        className="form-select"
                        onChange={handleDataChange}
                      >
                        <option value="">Select</option>
                        <option value="Nepal">Nepal</option>
                        <option value="India">India</option>
                        <option value="India">United Arab Emirates</option>
                        <option value="United States of America">
                          United States of America
                        </option>
                      </select>
                    </div>

                    <div className="form-section-content">
                      <label className="form-label">VDC/Municipality</label>
                      <input
                        type="text"
                        className="form-input"
                        onChange={handleDataChange}
                      />
                    </div>

                    <div className="form-section-content">
                      <label className="form-label">Present District</label>
                      <select
                        className="form-select"
                        onChange={handleDataChange}
                      >
                        <option value="">Select</option>
                        <option value="London">London</option>
                        <option value="Dubai">Dubai</option>
                        <option value="Paris">Paris</option>
                      </select>
                    </div>

                    {/* <div className="form-section-content">
                  <label className="form-label">Present Province</label>
                  <select className="form-select" onChange={handleDataChange}>
                    <option value="">Select</option>
                    <option value="export">Province 1</option>
                    <option value="import">Province</option>
                  </select>
                </div>
              </div> */}

                    <div className="form-section-content-container pb-0">
                      <div className="form-section-content">
                        <label className="form-label">House Number</label>
                        <input
                          type="text"
                          className="form-input"
                          onChange={handleDataChange}
                        />
                      </div>

                      <div className="form-section-content">
                        <label className="form-label">Ward Number</label>
                        <input
                          type="text"
                          className="form-input"
                          onChange={handleDataChange}
                        />
                      </div>

                      <div className="form-section-content">
                        <label className="form-label">Street/Tole</label>
                        <input
                          type="text"
                          className="form-input"
                          onChange={handleDataChange}
                        />
                      </div>

                      <div className="form-section-content">
                        <label className="form-label">Mobile Number</label>
                        <input
                          type="text"
                          className="form-input"
                          onChange={handleDataChange}
                        />
                      </div>

                      <div className="form-section-content">
                        <label className="form-label">
                          Home Phone (Landline)
                        </label>
                        <input
                          type="text"
                          className="form-input"
                          onChange={handleDataChange}
                        />
                      </div>

                      <div className="form-section-content">
                        <label className="form-label">
                          Office Phone Number
                        </label>
                        <input
                          type="text"
                          className="form-input"
                          onChange={handleDataChange}
                        />
                      </div>
                    </div>

                    <div className="form-section-content-container-single">
                      <div className="form-section-content">
                        <label className="form-label">Email</label>
                        <input
                          type="text"
                          className="form-input"
                          onChange={handleDataChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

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

export default OnboardingRegistration;
