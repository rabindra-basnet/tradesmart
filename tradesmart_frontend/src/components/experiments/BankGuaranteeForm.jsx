import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BankGuaranteeForm() {
  const [bankGuaranteeData, setBankGuaranteeData] = useState({
    custom_company_name: "",
    custom_company_address: "",
    custom_beneficiary_name: "",
    custom_beneficiary_address: "",
    custom_currency_type: "",
    custom_amount_in_figures: "",
    custom_amount_in_words: "",
    custom_guarantee_type: "",

    custom_validity_from_till: false, // Initial checkbox state
    custom_validity_from: "",
    custom_validity_till: "",

    custom_validity_period_check: false,
    custom_validity_day_period: "",
    custom_validity_caleneder_period_select: "",

    custom_validity_from_check: false,
    custom_validity_from_date: "",
    custom_validity_date_of_instance: false,
    custom_validity_expiry_date: "",

    custom_claim_validity_date_check: false,
    custom_claim_validity_date: "",
    custom_claim_validity_period_check: false,
    custom_claim_validity_period: "",
    custom_claim_validity_calender_select: "",
    custom_claim_expiry_date: "",

    custom_purpose: "",
    custom_contract_number: "",
    custom_file_attached_check_yes: false,
    custom_file_attached_check_no: false,

    custom_chose_files_related: null,

    custom_other_enclosed_documents: false,
    custom_other_files_related: null,

    custom_guarantee_name: "",
    custom_having_speciemen_signature__id_ref: "",

    custom_bank_loan_department_account_no: "",

    custom_applicant_check: false,
    custom_beneficiary_check: false,

    custom_claim_corrosponding_banks: "",

    custom_name_of_company: "",
    custom_enter_your_pan_number: "",
    custom_seal_of_the_firmcompany: "",

    custom_bank_guarantee_behalf_check_yes: false,
    custom_bank_guarantee_behalf_check_no: false,

    custom_guarantee_ref_no: "",
    custom_currency_npr: "",
    custom_favouring_ms: "",

    custom_counter_guarantee_amount: "",
    custom_counter_amount_in_words: "",
    custom_counter_comany_name: "",
    custom_company_department: "",
    custom_guarantee_amount: "",
    customamount_in_words: "",
    custom_counter_amount__in_words: "",
    custom_interest_rate: "",
    custom_guarantee_amounts: "",
    custom_counter_amount_in_figures: "",
    custom_amount_words: "",
    custom_counte_till_date: "",
    custom_counter_account_number: "",
    custom_counter_date_the: "",
    custom_counter_purpose_for: "",

    custom_error: null,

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
  }, [editBgRowData, reuseBgRowData]); // Dependency: Runs when editLcRowData changes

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
      console.log(updatedState);
      return updatedState;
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
      ? `http://192.168.10.3/api/resource/Bank Guarantee/${editBgRowData.name}`
      : `http://192.168.10.3/api/resource/Bank Guarantee`;

    try {
      // Step 2: Submit the main form data
      const submitresponse = await fetch(url, {
        method: editBgRowData ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: ` Bearer f8f1e1014a48b81:80cdf3e4ce12e94`,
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

      navigate("/onlinelc/tradesmart/bank-guarantee", { replace: true });
      console.log(data);
    } catch (error) {
      console.error("Error submitting form:", error);
      setBankGuaranteeData(error.message);
    }
  };

  return (
    <>
      <div className="m-0 p-0 box-border">
        <form
          onSubmit={handleSubmit}
          className="min-w-[95%] mx-auto my-6 p-4 bg-white shadow-lg rounded-lg text-sm"
        >
          <section className="mx-10 border border-gray-100 p-6">
            {/* Title Heading */}
            <h3 className="text-center text-2xl text-gray-800 font-bold mb-5">
              BG FORM DECENTRALIZED
            </h3>
            {/* Horizontal Line */}
            <div className="my-5 border-t border-gray-200" />

            {/* Guarantee to be issued on account of */}
            <section className="flex flex-wrap gap-6 mb-4">
              {/* Section 1 */}
              <div className="flex flex-col flex-1 min-w-[250px]">
                <h3 className="form-section-title px-3 py-2 text-lg font-bold text-left mb-4">
                  GUARANTEE TO BE ISSUED ON ACCOUNT OF
                </h3>
                <div className="mb-1/5">
                  <div className="flex flex-col mb-2 w-full md:w-full">
                    <label
                      className="font-semibold text-sm text-left text-gray-800 mb-2"
                      htmlFor="companyname"
                    >
                      Company Name
                    </label>
                    <input
                      className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                      type="text"
                      id="companyname"
                      placeholder="Enter Your Company Name"
                      name="custom_company_name"
                      value={bankGuaranteeData.custom_company_name}
                      onChange={handleDataChange}
                    />
                  </div>
                  <div className="flex flex-col mb-2 w-full md:w-full">
                    <label
                      className="font-semibold text-sm text-left text-gray-800 mb-2"
                      htmlFor="companyaddress"
                    >
                      Company Address
                    </label>
                    <input
                      className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                      type="text"
                      id="companyaddress"
                      placeholder="Please Enter Company Address"
                      name="custom_company_address"
                      value={bankGuaranteeData.custom_company_address}
                      onChange={handleDataChange}
                    />
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div className="flex flex-col flex-1 min-w-[250px]">
                <h3 className="form-section-title px-3 py-2 text-lg font-bold mb-4">
                  NAME AND ADDRESS OF BENEFICIARY
                </h3>
                <div className="mb-1/5">
                  <div className="flex flex-col mb-2 w-full md:w-full">
                    <label
                      className="font-semibold  text-left text-sm text-gray-800 mb-2"
                      htmlFor="beneficiaryname"
                    >
                      Beneficiary Name
                    </label>
                    <input
                      className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                      type="text"
                      id="beneficiaryname"
                      placeholder="Please Enter Beneficiary Name"
                      name="custom_beneficiary_name"
                      value={bankGuaranteeData.custom_beneficary_name}
                      onChange={handleDataChange}
                    />
                  </div>
                  <div className="flex flex-col mb-2 w-full md:w-full">
                    <label
                      className="font-semibold text-sm text-left text-gray-800 mb-2"
                      htmlFor="beneficiaryaddress"
                    >
                      Beneficiary Address
                    </label>
                    <input
                      className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                      type="text"
                      id="beneficiaryaddress"
                      placeholder="Please Enter Beneficiary Address"
                      name="custom_beneficiary_address"
                      value={bankGuaranteeData.custom_beneficiary_address}
                      onChange={handleDataChange}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            {/* currency and amount and type of gurantee */}
            <section className="flex flex-wrap gap-6 mb-4">
              {/* Currency and Amount */}
              <div className="flex flex-col flex-1 min-w-[250px]">
                <h3 className="form-section-title px-3 py-2 text-lg font-bold text-left mb-4">
                  CURRENCY & AMOUNT
                </h3>
                <div className="mb-4">
                  <div className=" flex justify-between gap-6">
                    {/* Field Container */}
                    <div className=" flex flex-col flex-none w-[48%] mb-4">
                      {/*  Your form content here */}
                      <label
                        className="font-semibold text-sm text-left text-gray-800 mb-2"
                        htmlFor="companyname"
                      >
                        Currency
                      </label>
                      <input
                        className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                        type="text"
                        id="companyname"
                        placeholder="Currency Type"
                        name="custom_currency_type"
                        value={bankGuaranteeData.custom_currency_type}
                        onChange={handleDataChange}
                      />
                    </div>
                    <div className=" flex flex-col flex-none w-[48%] mb-4">
                      {/*  Your form content here */}
                      <label
                        className="font-semibold text-sm text-left text-gray-800 mb-2"
                        htmlFor="companyaddress"
                      >
                        Amount in Figures
                      </label>
                      <input
                        className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                        type="text"
                        id="companyaddress"
                        placeholder="Amount in Figures"
                        name="custom_amount_in_figures"
                        value={bankGuaranteeData.custom_amount_in_figures}
                        onChange={handleDataChange}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col mb-4 w-full md:w-full">
                  <label
                    className="font-semibold text-sm text-left text-gray-800 mb-2"
                    htmlFor="companyaddress"
                  >
                    Amount in Words
                  </label>
                  <input
                    className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                    type="text"
                    id="companyaddress"
                    placeholder="Amount in words"
                    name="custom_amount_in_words"
                    value={bankGuaranteeData.custom_amount_in_words}
                    onChange={handleDataChange}
                  />
                </div>
              </div>
              {/* Section 2 */}
              {/* Type of Guarantee */}
              <div className="flex flex-col flex-1 min-w-[250px]">
                <h3 className="form-section-title px-3 py-2 text-lg font-bold mb-4">
                  TYPE OF GUARANTEE
                </h3>
                <div className="mb-4">
                  <div className="flex flex-col mb-4 w-full md:w-full">
                    <label
                      className="font-semibold  text-left text-sm text-gray-800 mb-2"
                      htmlFor="beneficiaryname"
                    >
                      Guarantee Type
                    </label>
                    <select
                      className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                      type="text"
                      id="beneficiaryname"
                      name="custom_guarantee_type"
                      value={bankGuaranteeData.custom_guarantee_type}
                      onChange={handleDataChange}
                    >
                      <option value="">Select</option>
                      <option value="Bid Bond">Bid Bond</option>
                      <option value="Performance Bond">Performance Bond</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>

            {/* sectio 4 */}
            {/* validity and Clear validity */}
            <section className="w-full flex flex-wrap gap-6 mb-4">
              {/* Currency and Amount */}
              <div className="flex flex-col flex-1 min-w-[250px]">
                <h3 className="form-section-title px-3 py-2 text-lg font-bold text-left mb-4">
                  VALIDITY (MM/DD/YY) IN GEORGIAN CALENDAR
                </h3>

                <div className="mb-4 min-w-full">
                  <div className="w-full flex justify-between gap-2 flex-wrap">
                    {/* Field Container */}
                    <div className=" flex flex-col flex-none w-[48%] mb-4">
                      {/*  Your form content here */}

                      <label
                        className="block font-semibold text-left text-gray-700 mb-2"
                        htmlFor="fromdate"
                      >
                        From
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600  self-center border-gray-300"
                          name="custom_validity_from_till"
                          checked={bankGuaranteeData.custom_validity_from_till}
                          onChange={handleDataChange}
                        />
                        <input
                          className={`w-full p-2 border border-gray-300 flex-wrap rounded-lg focus: ring focus: ring-blue-300 ${bankGuaranteeData.custom_validity_from_till
                            ? ""
                            : "bg-gray-200"
                            }`}
                          type="date"
                          id="fromdate"
                          name="custom_validity_from"
                          value={bankGuaranteeData.custom_validity_from}
                          onChange={handleDataChange}
                          disabled={
                            !bankGuaranteeData.custom_validity_from_till
                          }
                        />
                      </div>
                    </div>
                    <div className=" flex flex-col flex-none w-[48%] mb-4">
                      {/*  Your form content here */}
                      <label
                        className="block text-left font-semibold text-gray-700 mb-2"
                        htmlFor="todate"
                      >
                        Till
                      </label>
                      <input
                        className={`w-full flex-wrap p-2 border border-gray-300 rounded-lg focus: ring focus: ring-blue-300 ${bankGuaranteeData.custom_validity_from_till
                          ? ""
                          : "bg-gray-200"
                          }`}
                        type="date"
                        id="till date"
                        name="custom_validity_till"
                        value={bankGuaranteeData.custom_validity_till}
                        onChange={handleDataChange}
                        disabled={!bankGuaranteeData.custom_validity_from_till}
                      />
                    </div>
                  </div>
                  {/* Validity Period */}
                </div>
                <div>
                  <label className="block font-semibold text-left text-gray-700 mb-2">
                    Validity Period
                  </label>
                </div>
                <div className=" w-full text-sm font-medium  sm:flex sm:flex-col lg:flex-row dark:text-white">
                  <div className="w-full flex  flex-wrap items-center justify-start gap-3 flex-1 sm:flex-none lg:flex-none">
                    <div className="w-full">
                      <div className=" w-full flex items-center justify-start gap-2 flex-1 sm:flex-none lg:flex-none">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 border-gray-300"
                          name="custom_validity_period_check"
                          value={bankGuaranteeData.custom_validity_period_check}
                          onChange={handleDataChange}
                        />
                        <div className="w-full justify-between flex gap-5">
                          <input
                            type="text"
                            className={`w-[50%] p-2 gap-2 pt-[8px] border border-gray-300 rounded-lg text-black ${bankGuaranteeData.custom_validity_period_check
                              ? ""
                              : "bg-gray-200"
                              }`}
                            name="custom_validity_day_period"
                            value={
                              bankGuaranteeData?.custom_validity_day_period
                            }
                            onChange={handleDataChange}
                            disabled={
                              !bankGuaranteeData.custom_validity_period_check
                            }
                          />
                          <select
                            className={`w-[50%] flex-wrap border border-gray-300 rounded-lg text-black ${bankGuaranteeData.custom_validity_period_check
                              ? ""
                              : "bg-gray-200"
                              }`}
                            name="custom_validity_caleneder_period_select"
                            value={
                              bankGuaranteeData.custom_validity_caleneder_period_select
                            }
                            onChange={handleDataChange}
                            disabled={
                              !bankGuaranteeData.custom_validity_period_check
                            }
                          >
                            <option value="">Select</option>
                            <option value="Days">Days</option>
                            <option value="Months">Months</option>
                            <option value="Year">Year</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="w-full ">
                      <div className="flex items-center text-sm lg:my-2 mb-0 ">
                        <label
                          className="block font-semibold text-gray-700 m-auto"
                          htmlFor="from"
                        >
                          From
                        </label>
                      </div>
                    </div>

                    <div className="flex flex-col w-full self-center">
                      <div className="w-full flex items-center gap-4 m-4 ml-0">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 border-gray-300"
                          name="custom_validity_from_check"
                          value={bankGuaranteeData.custom_validity_from_check}
                          disabled={
                            !bankGuaranteeData.custom_validity_period_check
                          }
                          onChange={handleDataChange}
                        />
                        <input
                          type="date"
                          className="w-full p-[8px] border border-gray-300 rounded-lg text-black"
                          id="date"
                          name="custom_validity_from_date"
                          value={bankGuaranteeData.custom_validity_from_date}
                          onChange={handleDataChange}
                          disabled={
                            !bankGuaranteeData.custom_validity_from_check ||
                            !bankGuaranteeData.custom_validity_period_check
                          }
                        />
                      </div>
                      <div className=" w-full flex items-center gap-4 m-4 ml-0">
                        <input
                          type="checkbox"
                          id="instancedate"
                          name="custom_validity_date_of_instance"
                          checked={bankGuaranteeData.custom_validity_date_of_instance}
                          onChange={handleDataChange}
                          disabled={
                            !bankGuaranteeData.custom_validity_period_check
                          }
                        />
                        <label
                          htmlFor="instancedate"
                          className="w-full p-[8px] text-black"
                        >
                          Date of Instance
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* expiry date */}
                <div className="flex flex-col mb-4 w-full md:w-full">
                  <label
                    className="block font-semibold text-left text-gray-700 mb-2"
                    htmlFor="expirydate"
                  >
                    Expiry Date
                  </label>
                  <input
                    className={`w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 ${bankGuaranteeData.custom_validity_date_of_instance
                      ? ""
                      : "bg-gray-200"
                      }`}
                    type="date"
                    id="expirydate"
                    name="custom_validity_expiry_date"
                    value={bankGuaranteeData.custom_validity_expiry_date}
                    onChange={handleDataChange}
                    disabled={!bankGuaranteeData.custom_validity_date_of_instance}
                  />
                </div>
              </div>

              {/* Section 2 */}
              {/* claim validity */}
              <div className="flex flex-col flex-1 min-w-[250px]">
                <h3 className="form-section-title px-3 py-2 text-lg font-bold mb-4">
                  CLAIM VALIDITY
                </h3>
                <div className="mb-4">
                  <div className="flex flex-col mb-4 w-full md:w-full">
                    <label
                      className="block font-semibold text-left text-gray-700 mb-2"
                      htmlFor="claimvalidity"
                    >
                      Claim Validity
                    </label>
                    <div className="mb-4">
                      <div className="flex items-center gap-4">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 border-gray-300 self-center"
                          name="custom_claim_validity_date_check"
                          checked={
                            bankGuaranteeData.custom_claim_validity_date_check
                          }
                          onChange={handleDataChange}
                        />
                        <input
                          type="date"
                          className={`w-full p-2 border border-gray-300 rounded-lg ${bankGuaranteeData.custom_claim_validity_date_check
                            ? ""
                            : "bg-gray-200"
                            }`}
                          id="date"
                          name="custom_claim_validity_date"
                          value={bankGuaranteeData.custom_claim_validity_date}
                          onChange={handleDataChange}
                          disabled={
                            !bankGuaranteeData.custom_claim_validity_date_check
                          }
                        />
                      </div>
                    </div>
                    <div className="flex gap-3 items-center flex-wrap mb-4 lg:flex-nowrap flex-row">
                      <div className="flex items-center  gap-4 flex-wrap">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 border-gray-300 self-center"
                          name="custom_claim_validity_period_check"
                          checked={
                            bankGuaranteeData.custom_claim_validity_period_check
                          }
                          onChange={handleDataChange}
                        />
                        <div className="flex gap-4 flex-1">
                          <input
                            type="text"
                            className={`w-full pl-2 border border-gray-300 rounded-lg
                                                        ${bankGuaranteeData.custom_claim_validity_period_check
                                ? ""
                                : "bg-gray-200"
                              }`}
                            placeholder="Enter Time Period"
                            name="custom_claim_validity_period"
                            value={
                              bankGuaranteeData.custom_claim_validity_period
                            }
                            onChange={handleDataChange}
                            disabled={
                              !bankGuaranteeData.custom_claim_validity_period_check
                            }
                          />
                          <div className="flex gap-2 flex-wrap flex-1">
                            <select
                              className={`w-40 gap-2 p-2 border border-gray-300 rounded-lg ${bankGuaranteeData.custom_claim_validity_period_check
                                ? ""
                                : "bg-gray-200"
                                } `}
                              name="custom_claim_validity_calender_select"
                              value={
                                bankGuaranteeData.custom_claim_validity_calender_select
                              }
                              onChange={handleDataChange}
                              disabled={
                                !bankGuaranteeData.custom_claim_validity_period_check
                              }
                            >
                              <option value="">Select</option>
                              <option value="Days">Days</option>
                              <option value="Months">Months</option>
                              <option value="Year">Year</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      {/* <div className="flex items-center text-sm mb-2 "> */}

                      {/* </div> */}
                      <label
                        className="block font-semibold self-center text-gray-700 mx-auto"
                        htmlFor="from"
                      >
                        From Expiry Date
                      </label>
                    </div>

                    <div>
                      <label
                        className="block font-semibold text-left text-gray-700 mb-2"
                        htmlFor="claimexpirydate"
                      >
                        Claim Expiry Date
                      </label>
                      <input
                        className={`w-full p-2 border border-gray-300 rounded-lg focus: ring focus: ring-blue-300 ${bankGuaranteeData.custom_claim_validity_period_check
                          ? ""
                          : "bg-gray-200"
                          }`}
                        type="date"
                        id="claimexpirydate"
                        name="claimexpirydate"
                        disabled={
                          !bankGuaranteeData.custom_claim_validity_period_check
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* section 5 */}
            {/* Purpose of Guarantee */}
            <section className="flex flex-col gap-y-2 mb-2">
              <h3 className="form-section-title px-3 flex-wrap py-2 text-lg font-bold text-left mb-[0.1rem]">
                PURPOSE OF GUARANTEE
              </h3>
              <div className="flex flex-col flex-1 min-w-[250px]">
                <div className="mb-1">
                  <div className=" flex justify-between gap-y-2">
                    <div className=" flex flex-col flex-none w-[48%] mb-4">
                      <label
                        className="font-semibold text-sm text-left text-gray-800 mb-2"
                        htmlFor="custom_purpose"
                      >
                        Purpose
                      </label>
                      <textarea
                        className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                        type="text"
                        id="custom_purpose"
                        placeholder="Enter Your Company Name"
                        name="custom_purpose"
                        value={bankGuaranteeData.custom_purpose}
                        onChange={handleDataChange}
                      />
                    </div>
                    {/* Field Container */}
                    <div className=" flex flex-col flex-none w-[48%] mb-4">
                      <label
                        className="font-semibold text-sm text-left text-gray-800 mb-2"
                        htmlFor="companyaddress"
                      >
                        Contract Number
                      </label>
                      <input
                        className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                        type="text"
                        id="contractnumber"
                        name="contract_number"
                        value={bankGuaranteeData.contract_number}
                        onChange={handleDataChange}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col flex-1 min-w-[250px]">
                <div className="mb-2">
                  <div className=" flex justify-between gap-y-2">
                    <div className=" flex flex-col flex-none w-[48%] mb-2">
                      {/*  Your form content here */}
                      <label
                        className="font-semibold text-sm text-left text-gray-800 mb-2"
                        htmlFor="companyname"
                      >
                        File Attached
                      </label>
                      <div className="flex">
                        <div className="flex items-center ps-3">
                          <input
                            id="fileyes"
                            type="checkbox"
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                            name="custom_file_attached_check_yes"
                            checked={
                              bankGuaranteeData.custom_file_attached_check_yes
                            }
                            onChange={handleDataChange}
                          />
                          <label
                            htmlFor="fileyes"
                            className="py-3 ms-2 text-sm font-medium text-black-500"
                          >
                            Yes
                          </label>
                        </div>
                        <div className="flex items-center ps-3">
                          <input
                            id="fileno"
                            type="checkbox"
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-50 focus:ring-2"
                            name="custom_file_attached_check_no"
                            checked={
                              bankGuaranteeData.custom_file_attached_check_no
                            }
                            onChange={handleDataChange}
                          />
                          <label
                            htmlFor="fileno"
                            className="py-3 ms-2 text-sm font-medium text-black-500"
                          >
                            No
                          </label>
                        </div>
                      </div>
                      {bankGuaranteeData.custom_file_attached_check_yes && (
                        <input
                          className="w-2/2 p-2 text-sm text-gray-700 border border-gray-300 rounded-lg cursor-pointer bg-[#F2F7F2] focus:outline-none focus:ring focus:ring-blue-300 placeholder-gray-500"
                          id="file_input"
                          type="file"
                          name="custom_chose_files_related"
                          // files={bankGuaranteeData.custom_chose_files_related}
                          onChange={handleDataChange}
                        />
                      )}
                    </div>

                    <div className=" flex flex-col flex-none w-[48%] mb-4">
                      <div className="flex items-center ps-3">
                        <input
                          id="yes"
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                          name="custom_other_enclosed_documents"
                          checked={
                            bankGuaranteeData.custom_other_enclosed_documents
                          }
                          onChange={handleDataChange}
                        />
                        <div className="flex gap-y-2 flex-wrap">
                          <label
                            htmlFor=""
                            className="py-3 ms-2 text-sm gap-2 font-medium text-black-500"
                          >
                            Other Enclosed Documents{" "}
                            <strong className=" ms-1 sm:text-sm md:text-inherit text-red-800 rounded-lg bg-red-50 self-center dark:text-red-400 gap-y-3">
                              Please Attached Bid Notice
                            </strong>
                          </label>
                        </div>
                      </div>
                      {bankGuaranteeData.custom_other_enclosed_documents && (
                        <input
                          className="w-2/2 p-2 text-sm text-gray-700 border border-gray-300 rounded-lg cursor-pointer  bg-[#F2F7F2]  focus:outline-none focus:ring focus:ring-blue-300 placeholder-gray-500"
                          id="file_input"
                          type="file"
                          name="custom_other_files_related"
                          onChange={handleDataChange}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* section6 */}
            {/* PLEASE HANDOVER THE ORIGINAL  GUARANTEE TO */}
            <section className="flex gap-6 mb-4">
              <div className="flex flex-col flex-1 min-w-[250px]">
                <h3 className="form-section-title flex-wrap  px-3 py-2 text-lg font-bold text-left mb-4">
                  PLEASE HANDOVER THE ORIGINAL GUARANTEE TO
                </h3>
                <div className="mb-2">
                  <div className="flex justify-between gap-6">
                    {/* Field Container */}
                    <div className="flex flex-col flex-1 w-[48%] mb-4">
                      {/*  Your form content here */}
                      <label
                        className="font-semibold text-sm text-left text-gray-800 mb-2"
                        htmlFor="custom_guarantee_name"
                      >
                        Name
                      </label>
                      <input
                        className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                        type="text"
                        id="custom_guarantee_name"
                        placeholder="Handover Guarantee Name"
                        name="custom_guarantee_name"
                        value={bankGuaranteeData.custom_guarantee_name}
                        onChange={handleDataChange}
                      />
                    </div>
                    <div className=" flex flex-col flex-1 w-[48%] mb-4">
                      {/*  Your form content here */}
                      <label
                        className="font-semibold text-sm text-left text-gray-800 mb-2"
                        htmlFor="companyaddress"
                      >
                        Having Speciemen Signature/ ID ref
                      </label>
                      <input
                        className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                        type="text"
                        id="custom_having_speciemen_signature__id_ref"
                        placeholder="Speciemen Signature/ ID ref"
                        name="custom_having_speciemen_signature__id_ref"
                        value={
                          bankGuaranteeData.custom_having_speciemen_signature__id_ref
                        }
                        onChange={handleDataChange}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* section 7 */}
            {/* Plase debit our following account for necessary margin and charges  */}
            <section className="flex flex-wrap gap-6 mb-4">
              {/* Section 1 */}
              <div className="flex flex-col flex-1 min-w-[250px]">
                <h3 className="form-section-title px-3 py-2 text-lg font-bold text-left mb-4">
                  PLEASE DEBIT OUR FOLLOWING ACCOUNT FOR NECESSARY MARGIN AND
                  CHARGES
                </h3>
                <div className="mb-1/5">
                  <div className="flex flex-col mb-2 w-full md:w-full">
                    <input
                      className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                      type="text"
                      id="custom_bank_loan_department_account_no"
                      placeholder="Bank Loan Department Account No."
                      name="custom_bank_loan_department_account_no"
                      value={
                        bankGuaranteeData.custom_bank_loan_department_account_no
                      }
                      onChange={handleDataChange}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* section 8*/}
            {/* Incase Application ID for Counter Guarantee*/}
            <section className="flex flex-wrap flex-col gap-y-2 mb-2">
              <h3 className="form-section-title px-3 py-2 text-lg font-bold text-left mb-[0.1rem]">
                IN CASE APPLICATION ID FOR COUNTER GUARANTEE
              </h3>
              <div className="flex flex-col flex-1 min-w-[250px]">
                <div className="mb-2">
                  <div className="flex justify-between gap-y-2">
                    <div className=" flex flex-col flex-none w-[48%] mb-2">
                      {/*  Your form content here */}
                      <label
                        className="font-semibold text-sm text-left text-gray-800 mb-2"
                        htmlFor="companyname"
                      >
                        Charges - Other than GIBL
                      </label>
                      <div className="flex">
                        <div className="flex items-center ps-1/2">
                          <input
                            id="yes"
                            type="checkbox"
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                            name="custom_applicant_check"
                            checked={bankGuaranteeData.custom_applicant_check}
                            onChange={handleDataChange}
                          />
                          <label
                            htmlFor="yes"
                            className=" ms-2 text-sm font-medium text-black-500"
                          >
                            Applicant
                          </label>
                        </div>
                        <div className="flex items-center ps-3">
                          <input
                            id="no"
                            type="checkbox"
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                            name="custom_beneficiary_check"
                            checked={bankGuaranteeData.custom_beneficiary_check}
                            onChange={handleDataChange}
                          />
                          <label
                            htmlFor="no"
                            className="py-3 ms-2 text-sm font-medium text-black-500"
                          >
                            Beneficiary
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col flex-none w-[48%] mb-4">
                      {/*  Your form content here */}
                      <label
                        className="font-semibold text-sm text-left text-gray-800 mb-2"
                        htmlFor="companyname"
                      >
                        Claim Period for Corrosponding Banks
                      </label>
                      <input
                        className="p-2.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring focus:ring-blue-300 focus:border-blue-500"
                        type="date"
                        id="custom_claim_corrosponding_banks"
                        placeholder="Handover Guarantee Name"
                        name="custom_claim_corrosponding_banks"
                        value={
                          bankGuaranteeData.custom_claim_corrosponding_banks
                        }
                        onChange={handleDataChange}
                      />
                    </div>
                  </div>
                </div>
                <div className="m-0">
                  <p
                    style={{ wordSpacing: "0.5rem" }}
                    className="mb-3 text-justify text-black-500 dark:text-black-400"
                  >
                    We request you to Issue bank guarantee as per above details.
                    In making this request, we hereby commit to abide by
                    bank&apos;s policies and all applicable regulatory
                    provisions and latest /prevalling Uniform Rules for Demand
                    Guarantee (URCG) and hereby unconditionally and irrevocably
                    undertake to pay any claim or claims under this guarantee
                    without any arguments whatsoever. We also authorize you to
                    debit our account and/or to book loan as you may deem
                    necessary in our name to honor the claim(s) and also for
                    charges and other expenses as may be applicable.
                  </p>
                  <p
                    style={{ wordSpacing: "0.5rem" }}
                    className=" mb-3 text-justify text-black-500 dark:text-black-400 "
                  >
                    We hereby also confirm our understanding and agreement that
                    our liability under the guarantee Issued in favor of
                    Goverment of Nepal, Customs Offices shall continue to remain
                    valid even beyond the expiry date of the guarantee untill
                    either the original guarantee is returned to the Bank and
                    /or cancellation of the same is confirmed in writing to the
                    Bank by the Beneficiary. You are also authorized to debit
                    our account for commission and charges from expiry of the
                    guarantee till its cancellation.
                  </p>
                </div>
              </div>

              {/* this section is eauallly  */}
              <div className="flex justify-evenly gap-8 my-3 py-3">
                <div className="grid gap-y-5 md:grid-cols-2">
                  <div className="ml-4">
                    <label
                      htmlFor="first_name"
                      className="block text-sm font-medium text-black-900 dark:text-black self-center"
                    >
                      Name of Firm/Company
                    </label>
                  </div>
                  <div className="ml-4">
                    <input
                      type="text"
                      id="last_name"
                      className="self-center border border-gray-300 text-black-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-white-700 dark:border-white-600 dark:placeholder-white-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      placeholder="Name of Firm/Company"
                      name="custom_name_of_company"
                      value={bankGuaranteeData.custom_name_of_company}
                      onChange={handleDataChange}
                    />
                  </div>
                  <div className="ml-4">
                    <label
                      htmlFor="first_name"
                      className="block text-sm font-medium text-black-900 dark:text-black"
                    >
                      Enter Your Pan Number
                    </label>
                  </div>
                  <div className="ml-4">
                    <input
                      type="text"
                      id="last_name"
                      className="border border-gray-300 text-black-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-white-700 dark:border-white-600 dark:placeholder-white-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      placeholder="Pan Number"
                      name="custom_enter_your_pan_number"
                      value={bankGuaranteeData.custom_enter_your_pan_number}
                      onChange={handleDataChange}
                    />
                  </div>
                  <div className="ml-4">
                    <label
                      htmlFor="first_name"
                      className="block text-sm font-medium text-black-900 dark:text-black"
                    >
                      Seal of the Firm/Company
                    </label>
                  </div>
                  <div className="ml-4">
                    <input
                      type="text"
                      id="last_name"
                      className="border border-gray-300 text-black-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-white-700 dark:border-white-600 dark:placeholder-white-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      placeholder="Seal of the Firm/Company"
                      name="custom_seal_of_the_firmcompany"
                      value={bankGuaranteeData.custom_seal_of_the_firmcompany}
                      onChange={handleDataChange}
                    />
                  </div>
                </div>

                <div
                  className=" flex flex-col flex-none w-[48%] mb-2 shadow-sm border
                            p-3 self-center bg-red-200 rounded-3xl text-green-900"
                >
                  <label
                    className="font-semibold text-sm text-left text-gray-800 mb-2"
                    htmlFor="companyname"
                  >
                    Is the Bank Guarantee to be issued on behalf of 3rd party or
                    JV?
                  </label>
                  <div className="flex ">
                    <div className="flex items-center ps-3">
                      <input
                        id="yesguarantee"
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-white-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                        name="custom_bank_guarantee_behalf_check_yes"
                        checked={
                          bankGuaranteeData.custom_bank_guarantee_behalf_check_yes
                        }
                        onChange={handleDataChange}
                      />
                      <label
                        htmlFor="yesguarantee"
                        className="py-3 ms-2 text-sm font-medium text-black-500"
                      >
                        Yes
                      </label>
                    </div>
                    <div className="flex items-center ps-3">
                      <input
                        id="noguarantee"
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                        name="custom_bank_guarantee_behalf_check_no"
                        checked={
                          bankGuaranteeData.custom_bank_guarantee_behalf_check_no
                        }
                        onChange={handleDataChange}
                      />
                      <label
                        htmlFor="noguarantee"
                        className="py-3 ms-2 text-sm font-medium text-black-500"
                      >
                        No
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* section 9 */}
            {/*  issued behalf for counter guarantee */}
            {bankGuaranteeData.custom_bank_guarantee_behalf_check_yes && (
              <section className="flex m-3 shadow-sm flex-col gap-y-6  bg-gray-100">
                <div className=" bg-white p-3 rounded-md shadow-lg">
                  <h3 className="form-section-title px-3 py-2 text-lg text-center font-bold mb-[0.1rem]">
                    For Counter Guarantee
                  </h3>
                  <div className="flex gap-4 my-4 flex-wrap">
                    <div className="flex flex-col flex-1">
                      <label
                        className="text-sm text-left font-medium"
                        htmlFor="guaranteerefno"
                      >
                        Guarantee ref. No
                      </label>
                      <input
                        className="border border-gray-300 rounded p-2"
                        type="text"
                        id="guaranteerefno"
                        name="custom_guarantee_ref_no"
                        value={bankGuaranteeData.custom_guarantee_ref_no}
                        onChange={handleDataChange}
                      />
                    </div>
                    <div className="flex flex-col flex-1">
                      <label
                        className="text-sm text-left font-medium"
                        htmlFor="fornpr"
                      >
                        FOR NPR
                      </label>
                      <input
                        className="border border-gray-300 rounded p-2"
                        type="number"
                        id="fornpr"
                        name="custom_currency_npr"
                        value={bankGuaranteeData.custom_currency_npr}
                        onChange={handleDataChange}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 mb-6">
                    <label
                      className="text-sm text-left font-medium"
                      htmlFor="favouringM/S"
                    >
                      Favouring M/S
                    </label>
                    <textarea
                      className="border border-gray-300 rounded p-2 w-full mt-1"
                      id="favouringM/s"
                      name="custom_favouring_ms"
                      value={bankGuaranteeData.custom_favouring_ms}
                      onChange={handleDataChange}
                    />
                  </div>
                  <div className="bg-white p-1 rounded-lg">
                    <div className="space-y-4 text-justify my-3">
                      <label
                        style={{ wordSpacing: "0.5rem" }}
                        className=" flex flex-wrap items-center text-gray-700"
                      >
                        In considerations of your signing the above letter of
                        guarantee for NPR
                        <input
                          type="number"
                          placeholder="200,000"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_counter_guarantee_amount"
                          value={
                            bankGuaranteeData.custom_counter_guarantee_amount
                          }
                          onChange={handleDataChange}
                        />
                        (Nepalese Rupees
                        <input
                          type="text"
                          placeholder="Two hundred thousand"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_counter_amount_in_words"
                          value={
                            bankGuaranteeData.custom_counter_amount_in_words
                          }
                          onChange={handleDataChange}
                        />
                        only ) in favour of
                        <input
                          type="text"
                          placeholder="CompanyName"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_counter_comany_name"
                          value={bankGuaranteeData.custom_counter_comany_name}
                          onChange={handleDataChange}
                        />
                        ( principal creditor) at the request.
                        <div></div>
                        We undertake to indemnity and hold you harmless against
                        any claims, damage or cost arising under the said
                        guarantee in the event of you being called upon to pay
                        to
                        <input
                          type="text"
                          placeholder="Department of Urban Development"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_company_department"
                          value={bankGuaranteeData.custom_company_department}
                          onChange={handleDataChange}
                        />
                        (beneficiary) the amount of NPR
                        <input
                          type="number"
                          placeholder="200,000"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_guarantee_amount"
                          value={bankGuaranteeData.custom_guarantee_amount}
                          onChange={handleDataChange}
                        />
                        (Nepalese Rupees
                        <input
                          type="text"
                          placeholder="Two hundred thousand"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="customamount_in_words"
                          value={bankGuaranteeData.customamount_in_words}
                          onChange={handleDataChange}
                        />
                        only ) or part thereof in terms of the guarantee
                        executed by you in their favor, you shall be deemed
                        entitled to pay the amount to them without any reference
                        to us and we shall on demand from you make good such
                        amount to you to the extent of NPR
                        <input
                          type="number"
                          placeholder="200,000"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_guarantee_amount"
                          value={bankGuaranteeData.custom_guarantee_amount}
                          onChange={handleDataChange}
                        />
                        (Nepalese Rupees
                        <input
                          type="text"
                          placeholder="Two hundred thousand"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_counter_amount__in_words"
                          value={
                            bankGuaranteeData.custom_counter_amount__in_words
                          }
                          onChange={handleDataChange}
                        />
                        only ) with interest at the rate of{" "}
                        <input
                          type="number"
                          placeholder="Interest Rate"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_interest_rate"
                          value={bankGuaranteeData.custom_interest_rate}
                          onChange={handleDataChange}
                        />{" "}
                        % per annum upto the date of payment. Your statement to
                        the effect that such a payment have been made by you
                        under the guarantee refered to therein shall be
                        conclusive and binding on us without any proof being
                        called upon. In the event of our failing to discharges
                        our liabilities to you under this indemnity you shall be
                        entitled to excercise your lien on the balances in our
                        accounts maintained with your branch or any other branch
                        of your company/ bank or money, share, securities,
                        belonging to us which may be held by you or which may
                        come to your hands as bankers and appropriate the same
                        to the extent of NPR
                        <input
                          type="number"
                          placeholder="200,000"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_guarantee_amounts"
                          value={bankGuaranteeData.custom_guarantee_amounts}
                          onChange={handleDataChange}
                        />
                        (Nepalese Rupees
                        <input
                          type="text"
                          placeholder="Two hundred thousand"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_counter_amount_in_figures"
                          value={
                            bankGuaranteeData.custom_counter_amount_in_figures
                          }
                          onChange={handleDataChange}
                        />{" "}
                        only ) towards our liabilities under this indemnity.
                        <strong>
                          {" "}
                          You are unconditionally authorized to debit my/ our
                          company/ firm account No
                        </strong>
                        <input
                          type="number"
                          placeholder="Account Number"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2"
                          name="custom_counter_account_number"
                          value={
                            bankGuaranteeData.custom_counter_account_number
                          }
                          onChange={handleDataChange}
                        />
                        maintained with you for the amount of claim (if any)
                        under this bank guarantee
                        <div></div>
                        This indemnity shall contining security binding on us
                        and shall remain in force and effect up to
                        <input
                          type="date"
                          placeholder="eg. dd/mm/yy"
                          className="border border-gray-300 rounded p-2 mt-1 mx-2 "
                          name="custom_counte_till_date"
                          value={bankGuaranteeData.custom_counte_till_date}
                          onChange={handleDataChange}
                        />
                      </label>
                    </div>

                    <div className="flex justify-between flex-wrap gap-4">
                      <div className="flex flex-col">
                        <label
                          className="text-sm text-left font-medium"
                          htmlFor="datedthe"
                        >
                          Dated the
                        </label>
                        <input
                          className="border border-gray-300 rounded p-2 mt-1"
                          type="date"
                          id="datedthe"
                          name="custom_counter_date_the"
                          value={bankGuaranteeData.custom_counter_date_the}
                        />
                      </div>
                      <div className="flex flex-col">
                        <label
                          className="text-sm text-left font-medium"
                          htmlFor="for"
                        >
                          For
                        </label>
                        <input
                          className="border text-black border-gray-300 rounded p-2 mt-1"
                          type="text"
                          id="for"
                          placeholder="write what for"
                          name="custom_counter_purpose_for"
                          value={bankGuaranteeData.custom_counter_purpose_for}
                          onChange={handleDataChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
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
          </section>
        </form>
      </div>
    </>
  );
}

export default BankGuaranteeForm;
