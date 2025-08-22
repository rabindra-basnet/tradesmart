import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BankGuaranteeBeneficiaryTable from "./BankGuarantee/BankGuaranteeBeneficiaryTable";
import BankGuaranteeDescriptionTable from "./BankGuarantee/BankGuaranteeDescriptionTable";
import BankGuaranteeJVDetailsTable from "./BankGuarantee/BankGuaranteeJVDetailsTable";

function BankGuaranteeForm() {
  const [bankGuaranteeData, setBankGuaranteeData] = useState({
    // Lead Information
    clasification_of_bg: "",
    type_of_bg: "",
    for_of_undertaking: "",
    bg_category: "",
    custom_vechicle_details:"",

    // applicant details
    cif_id: "",
    applicant_name:"",
    applicant_type:"",
    //  Is JV Available
    jv_details_table: [],

    // Benefocary Details
    no_of_beneficiary: "",
    beneficiary_type: "",
    beneficiary_table_data: [],

    //  Purpose
    purpose_of__guarantee: "",
    contract_number: "",
    contract_date: "",
    valid_until: "",

    // Bg Details
    under_taking_amount_currency_code: "",
    under_taking_amount_figures: "",
    bg_expiry_place: "",
    claim_expiry_date: "",

    //  Shipping details
    lc_number:"",
    lc_amount:"",
    bill_of_lading_no:"",
    carrier_name_and_address:"",
    carrier_id:"",

    // grid table description
    goods_descrition_details: [],
  });

  const navigate = useNavigate();

  //handling the rowdata for reuse
  const location = useLocation();
  const editBgRowData = location.state?.editBgRowData || null;
  const reuseBgRowData = location.state?.reuseBgRowData || null;
  console.log(editBgRowData);

  // Update lcFormData when rowData is available
  useEffect(() => {
    if (editBgRowData) {
      setBankGuaranteeData({
        ...bankGuaranteeData,
        ...editBgRowData,
      });
    }
    if (reuseBgRowData) {
      setBankGuaranteeData({
        ...bankGuaranteeData,
        ...reuseBgRowData,
      });
    }
  }, [editBgRowData, reuseBgRowData]);

  const handleDataChange = (e) => {
    const { name, value, checked, type, files } = e.target;

    const exclusivityMap = {
      custom_file_attached_check_yes: ["custom_file_attached_check_no"],
      custom_file_attached_check_no: ["custom_file_attached_check_yes"],
      custom_applicant_check: ["custom_beneficiary_check"],
      custom_beneficiary_check: ["custom_applicant_check"],
      custom_bank_guarantee_behalf_check_yes: [
        "custom_bank_guarantee_behalf_check_no",
      ],
      custom_bank_guarantee_behalf_check_no: [
        "custom_bank_guarantee_behalf_check_yes",
      ],
    };

    setBankGuaranteeData((prevState) => {
      const updatedState = {
        ...prevState,
        [name]:
          type === "checkbox" ? checked : type === "file" ? files[0] : value,
      };
      if (exclusivityMap[name]) {
        exclusivityMap[name].map((field) => {
          updatedState[field] = false;
        });
      }

      console.log("The updated data : ", updatedState);
      return updatedState;
    });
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
          Authorization: "Bearer f22c7e0d8ad50b0:f4472ef7930965c",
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bgDocumentUrls = {};

    //File upload for Custom File
    if (bankGuaranteeData.custom_chose_files_related) {
      bgDocumentUrls.custom_chose_files_related = await uploadFile(
        bankGuaranteeData.custom_chose_files_related
      );
    } else {
      bankGuaranteeData.custom_chose_files_related = null;
    }

    //File upload for other file
    if (bankGuaranteeData.custom_other_files_related) {
      bgDocumentUrls.custom_other_files_related = await uploadFile(
        bankGuaranteeData.custom_other_files_related
      );
    } else {
      bankGuaranteeData.custom_other_files_related = null;
    }

    const url = editBgRowData
      ? `http://192.168.10.3:8001/api/resource/Bank Guarantee/${editBgRowData.name}`
      : `http://192.168.10.3:8001/api/resource/Bank Guarantee`;

    try {
      // Step 2: Submit the main form data
      const submitresponse = await fetch(url, {
        method: editBgRowData ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer f22c7e0d8ad50b0:e2c72513b7e429e",
          credentials: "omit",
        },
        body: JSON.stringify({
          ...bankGuaranteeData,
          ...bgDocumentUrls,
        }),
      });

      if (!submitresponse.ok) {
        const errorText = await submitresponse.text(); // Get the response text for debugging
        throw new Error(
          `Failed to submit the data: ${submitresponse.status} ${errorText}`
        );
      }

      const data = await submitresponse.json();
      console.log("Bank Guarantee created:", data);

      navigate("/tradesmart_frontend/tradesmart/bank-guarantee", { replace: true });
      console.log(data);
    } catch (error) {
      console.error("Error submitting form:", error);
      setBankGuaranteeData(error.message);
    }
  };

  const handleBeneficialOwnerDetails = (data) => {
    setBankGuaranteeData({
      ...bankGuaranteeData,
      beneficiary_table_data: data,
    });
  };

  useEffect(() => {
    console.log("The table data has been added :", bankGuaranteeData);
  }, [handleBeneficialOwnerDetails]);

  const handleDescriptionGoodsDetails = (data) => {
    setBankGuaranteeData({
      ...bankGuaranteeData,
      goods_descrition_details: data,
    });
  };

  const handleJVDetails = (data) => {
    setBankGuaranteeData({
      ...bankGuaranteeData,
      jv_details_table: data,
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="form-container">
          {/* Form Title Section  */}
          <div className="form-title">
            {/* Title Heading */}
            <h1 className="form-heading">BG FORM DECENTRALIZED</h1>
            {/* Subheading with Logo and Text */}
            <div className="form-sub-heading">
              {/* <img src="" alt="Global Logo" className="w-12 h-12" /> */}
              <h2>Welcome to CAS Bank LC Form</h2>
            </div>
          </div>
          {/* Horizontal Line */}
          <div className="form-horizontal-line" />

          {/*Section 1: Lead Information */}
          <div className="form-section">
            <h3 className="form-section-title">Lead Information</h3>
            <div className="form-section-content-container gap-6">
              <div className="form-section-content">
                <label className="form-label" htmlFor="companyname">
                  Clasification of BG  <span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  className="form-select"
                  name="clasification_of_bg"
                  value={bankGuaranteeData.clasification_of_bg}
                  onChange={handleDataChange}
                  required
                >
                  <option value="" disabled>Select</option>
                  <option value="Local">Local</option>
                  <option value="Counter Guarantee (International Gtee)">
                    Counter Guarantee (International Gtee)
                  </option>
                  <option value="BG against Counter G'tee">
                    BG against Counter G'tee
                  </option>
                  <option value="Line of Credit/Commitment Liability">
                    Line of Credit/Commitment Liability
                  </option>
                  <option value="Others">Others</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="type_of_bg">
                  Type of BG  <span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  className="form-select"
                  name="type_of_bg"
                  value={bankGuaranteeData.type_of_bg}
                  onChange={handleDataChange}
                  required
                >
                  <option value="" disabled>Select</option>
                  <option value="Tender G'tee(Bid Bond)">
                    Tender G'tee(Bid Bond)
                  </option>

                  <option value="Performance G'tee">Performance G'tee</option>
                  <option value="Financial G'tee">Financial G'tee</option>
                  <option value="Advance Payment G'tee">
                    Advance Payment G'tee
                  </option>
                  <option value="Retention & Warranty Bond">
                    Retention & Warranty Bond
                  </option>
                  <option value="Payment G'tee">Deferred Payment G'tee</option>
                  <option value="Payment G'tee">Payment G'tee</option>
                  <option value="Shipping G'tee">Shipping G'tee</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="companyaddress">
                  Form of Undertaking  <span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  className="form-select"
                  name="form_of_undertaking"
                  value={bankGuaranteeData.form_of_undertaking}
                  onChange={handleDataChange}
                  required
                >
                  <option value="" disabled>Select</option>
                  <option value="DGAR (Demand Guarantee)">
                    DGAR (Demand Guarantee){" "}
                  </option>
                  <option value="STBY (Standby LC)">STBY (Standby LC)</option>
                </select>
              </div>{" "}
              <div className="form-section-content">
                <label className="form-label" htmlFor="companyaddress">
                  BG Category  <span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  className="form-select"
                  name="custom_bg_category"
                  value={bankGuaranteeData.custom_bg_category}
                  onChange={handleDataChange}
                  required
                >
                  <option value="" disabled >Select</option>
                  <option value="Suppliers Credit">Suppliers Credit</option>
                  <option value="Customs">Customs</option>
                  <option value="Court">Court</option>
                  <option value="Vehicle Permit">Vehicle Permit</option>
                  <option value="Government">Government</option>
                  <option value="Industry">Industry</option>
                  <option value="Trading">Trading</option>
                </select>
              </div>
              <div className="form-section-content">

              </div>
              {bankGuaranteeData.custom_bg_category === "Vehicle Permit" && (
                <div className="form-section-content">
                  <label className="form-label" htmlFor="companyname">
                    Vechicle Details
                  </label>
                  <input
                    className="form-select"
                    type="text"
                    id="custom_vechicle_details"
                    placeholder="Vechicles Details"
                    name="custom_vechicle_details"
                    value={bankGuaranteeData.custom_vechicle_details}
                    onChange={handleDataChange}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Applicant Details */}
          <div className="form-section">
            <h3 className="form-section-title">Applicant Details</h3>
            <div className="form-section-content-container gap-6">
              <div className="form-section-content">
                <label className="form-label" htmlFor="custom_cif_id">
                  CIF ID
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="cif_id"
                  placeholder="Enter Your customer Id"
                  name="cif_id"
                  value={bankGuaranteeData.cif_id}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="custom_cif_id">
                  Applicant Name  <span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="applicant_name"
                  placeholder="Enter Your Name"
                  name="applicant_name"
                  value={bankGuaranteeData.applicant_name}
                  onChange={handleDataChange}
                  required
                />
              </div>
            </div>
            <div className="form-section-content-container-single pt-0">
              <div className="form-section-content">
                <label className="form-label" htmlFor="companyaddress">
                  Applicant Type
                </label>
                <select
                  className="form-select"
                  name="applicant_type"
                  value={bankGuaranteeData.applicant_type}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>Select</option>
                  <option value="Single">Single</option>
                  <option value="JV">Joint Venture (JV)</option>
                </select>
              </div>
            </div>
          </div>

          {bankGuaranteeData.applicant_type === "JV" && (
            <div className="form-section">
              <h3 className="form-section-title">JV Details</h3>
              <div className="form-section-content-container-single pt-0 sm:text-[12px]">
                <BankGuaranteeJVDetailsTable 
                  tabledata={bankGuaranteeData.jv_details_table}
                  onSubmit={handleJVDetails} 
                />
              </div>
            </div>
          )}

          {/* Section 2: Beneficiary Detail */}
          <div className="form-section">
            <h3 className="form-section-title">Beneficiary Details</h3>
            <div className="form-section-content-container ">
              <div className="form-section-content">
                <label className="form-label" htmlFor="noofbeneficiary">
                  No of Beneficiary
                </label>
                <input
                  className="form-input"
                  type="number"
                  id="no_of_beneficiary"
                  placeholder="Enter number of beneficiary"
                  name="no_of_beneficiary"
                  value={bankGuaranteeData.no_of_beneficiary}
                  onChange={handleDataChange}
                  min="0"
                />
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="beneficiaryaddress">
                  Beneficiary Type
                </label>
                <select
                  className="form-select"
                  name="beneficiary_type"
                  value={bankGuaranteeData.beneficiary_type}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="Suppliers Credit">Suppliers Credit</option>
                  <option value="Customs">Customs</option>
                  <option value="Court">Court</option>
                  <option value="Customs">Government</option>
                  <option value="Court">Others</option>
                </select>
              </div>
            </div>
            <div className="form-section-content-container-single pt-0 sm:text-[12px]">
              <BankGuaranteeBeneficiaryTable
                onSubmit={handleBeneficialOwnerDetails}
                tabledata={bankGuaranteeData.beneficiary_table_data}
                maxBeneficiaries={bankGuaranteeData.no_of_beneficiary}
              />
            </div>
          </div>

          {/* BG Details */}
          <div className="form-section">
            <h3 className="form-section-title">BG Details </h3>
            <div className="form-section-content-container gap-6">
              <div className="form-section-content">
                <label className="form-label">
                  Under Taking Amount Currency Code
                </label>
                <select
                  className="form-select"
                  name="under_taking_amount_currency_code"
                  value={bankGuaranteeData.under_taking_amount_currency_code}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>Select</option>
                  <option value="USD">USD - United States Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="NPR">NPR - Nepalese Rupee</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                  <option value="AUD">AUD - Australian Dollar</option>
                  <option value="CAD">CAD - Canadian Dollar</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label">
                  Under Taking Amount Figures
                </label>
                <input
                  className="form-input"
                  type="number"
                  id="under_taking_amount_figures"
                  placeholder="Amount in figures"
                  name="under_taking_amount_figures"
                  value={bankGuaranteeData.under_taking_amount_figures}
                  onChange={handleDataChange}
                  min="0"
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">Claim Expiry Date</label>
                <input
                  className="form-input"
                  type="date"
                  id="claim_expiry_date"
                  placeholder="Enter Your Company Name"
                  name="claim_expiry_date"
                  value={bankGuaranteeData.claim_expiry_date}
                  onChange={handleDataChange}
                  
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">BG Expiry Place</label>
                <input
                  className="form-input"
                  type="text"
                  id="bg_expiry_place"
                  placeholder="Exipry Date"
                  name="bg_expiry_place"
                  value={bankGuaranteeData.bg_expiry_place}
                  onChange={handleDataChange}
                 
                />
              </div>
            </div>
          </div>

          {/* Purpose of Guarantee */}
          <div className="form-section">
            <h3 className="form-section-title">PURPOSE OF GUARANTEE</h3>
            <div className="form-section-content-container-four gap-6">
              <div className="form-section-content">
                <label className="form-label" htmlFor="purpose_of__guarantee">
                  Purpose of Guarantee
                </label>
                <textarea
                  className="form-select"
                  type="text"
                  id="purpose_of__guarantee"
                  placeholder="Enter Purpose of Guarantee"
                  name="purpose_of__guarantee"
                  value={bankGuaranteeData.purpose_of__guarantee}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="contractnumber">
                  Contract Date
                </label>
                <input
                  className="form-input"
                  type="date"
                  id="contract_date"
                  name="contract_date"
                  value={bankGuaranteeData.contract_date}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="valid_until">
                  Valid Until
                </label>
                <input
                  className="form-input"
                  type="date"
                  id="valid_until"
                  name="valid_until"
                  value={bankGuaranteeData.valid_until}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="contractnumber">
                  Contract Number
                </label>
                <input
                  className="form-select"
                  type="number"
                  id="contractnumber"
                  name="contract_number"
                  placeholder="Enter Contract Number"
                  value={bankGuaranteeData.contract_number}
                  onChange={handleDataChange}
                  min='0'
                />
              </div>
            </div>
          </div>
          {/* Shipping Guarantee */}
          {bankGuaranteeData.custom_type_of_bg == "Shipping G'tee" &&
           <div className="form-section">
            <h3 className="form-section-title">For Shipping Guarantee</h3>
            <div className="form-section-content-container-four gap-6">
              <div className="form-section-content">
                <label className="form-label" htmlFor="lc_number">
                  LC Number
                </label>
                <textarea
                  className="form-select"
                  type="text"
                  id="lc_number"
                  placeholder="Enter LC Number"
                  name="lc_number"
                  value={bankGuaranteeData.lc_number}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="lc_amount">
                    LC Amount (FCY)
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="lc_amount"
                  name="custom_lc_amount"
                  placeholder="Enter Lc Amount (FCY)"
                  value={bankGuaranteeData.custom_lc_amount}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="bill_of_landing_no">
                    Bill of Lading No.
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="bill_of_lading_no"
                  name="bill_of_lading_no"
                  placeholder="Enter Bill of Lading Number"
                  value={bankGuaranteeData.bill_of_lading_no}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-section-content">
                <label className="form-label" htmlFor="companyname">
                    Carrier Name & Address
                </label>
                <input
                  className="form-select"
                  type="text"
                  id="carrier_name_and_address"
                  name="carrier_name_and_address"
                  placeholder="Enter carrier name and address"
                  value={bankGuaranteeData.carrier_name_and_address}
                  onChange={handleDataChange}
                />
              </div>
              <div className="form-section-content">
                <label htmlFor="carrier_id" className="form-label">
                  Carrier ID
                </label>
                <input
                 className="form-input"
                 type="text"
                 id="carrier_id" 
                 name="carrier_id" 
                 placeholder="Enter Carrier ID"
                 value={bankGuaranteeData.carrier_id}
                 onChange={handleDataChange}
                 />
              </div>
            </div>
          </div>
          }


          {/* Goods and Services  */}
          <div className="form-section">
            <h3 className="form-section-title">
              Description of goods and services
            </h3>
            <div className="form-section-content-container-single pt-0 sm:text-[12px]">
              <BankGuaranteeDescriptionTable
                onSubmit={handleDescriptionGoodsDetails}
                tabledata={bankGuaranteeData.goods_descrition_details}
              />
            </div>
          </div>

          {/* Horizontal line */}
          <div className="border-t border-gray-300 my-4" />
          {/* section 10 */}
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
    </>
  );
}

export default BankGuaranteeForm;
