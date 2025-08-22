import React, { useEffect, useState } from "react";
import OnBoardingTable from "../onboardingTableAndDialogBox/OnBoardingBeneficialTable";

const CorporateOnBoardingForm = () => {
  const [beneficialData, setBeneficialData] = useState({});

  const handleDataChange = () => {
    console.log(e);
  };

  const handleBeneficialOwnerDetails = (data) => {
    setBeneficialData(data);
  };

  useEffect(() => {
    console.log(beneficialData);
  }, [beneficialData]);

  return (
    <>
      <form>
        <div className="form-container">
          {/* Form Title Section  */}
          <div className="form-title">
            {/* Title Heading */}
            <h1 className="form-heading">LC FORM DECENTRALIZED</h1>
            {/* Subheading with Logo and Text */}
            <div className="form-sub-heading">
              <img src="" alt="Global Logo" className="w-12 h-12" />
              <h2>Welcome to Nepal ABC Bank LC Form</h2>
            </div>
          </div>
          {/* Horizontal Line */}
          <hr className="horizontal-line" />

          {/* Top of the Form Fields  */}
          <div className="form-section">
            <div className="form-section-content-container-four">
              {/* <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Request Number
                </label>
                <input
                  type="text"
                  disabled
                  placeholder="CASA-0000010480_Process"
                  className="form-input"
                />
              </div>
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Branch Name
                </label>
                <input
                  type="text"
                  disabled
                  placeholder="PUTALISADAK BRANCH"
                  className="form-input"
                />
              </div>
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Branch Code
                </label>
                <input
                  type="text"
                  disabled
                  placeholder="001"
                  className="form-input"
                />
              </div>
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Initiated By
                </label>
                <input
                  type="text"
                  disabled
                  placeholder="test"
                  className="form-input"
                />
              </div> */}
              <div className="form-section-content">
                <label className="form-label">Organization Type</label>
                <select className="form-select">
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label">Product Type</label>
                <select className="form-select">
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label">Sub Sector</label>
                <select className="form-select">
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label">Segment</label>
                <select className="form-select">
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>
            </div>
          </div>

          {/* Applicant Details  */}
          <div className="form-section">
            <h3 className="form-section-title">Applicant Details</h3>

            {/* Applicant Details  */}
            <div className="form-section-content-container-three">
              <div className="form-section-content">
                <label className="form-label">Customer Relation</label>
                <select className="form-select">
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Company CIF ID
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>

              {/* Empty DIV  */}
              <div className="form-section-content"></div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Name of Organization
                </label>
                <input
                  type="text"
                  placeholder="ABC PVT LTD"
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Name of Organization (Nepali)
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>

              <div className="form-section-content">
                <label className="form-label">Nature of Business</label>
                <select className="form-select">
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Currency</label>
                <select className="form-select">
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Purpose of Account</label>
                <select className="form-select">
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Constitution</label>
                <select className="form-select">
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Date of Establishment
                </label>
                <input
                  type="date"
                  placeholder="ABC PVT LTD"
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Key Contact Person
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>

              <div className="form-section-content">
                <label className="form-label">Rm ID</label>
                <select className="form-select">
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Website
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>
            </div>

            {/* Registered Address  */}
            <h3 className="form-section-title">Registered Address</h3>
            <div className="form-section-content-container-three">
              <div className="form-section-content">
                <label className="form-label">Registered Country</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Foreign VDC/municipality
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>

              <div className="form-section-content">
                <label className="form-label">Foreign City/District</label>
                <select className="form-select">
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Foreign State</label>
                <select className="form-select">
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  House Number
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Ward Number
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Street/Tole
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Contact Number
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Mobile Code
                </label>
                <input
                  disabled
                  type="text"
                  placeholder=""
                  className="form-input"
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Cell Number
                </label>
                <input type="text" placeholder="" className="form-input" />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Email
                </label>
                <input
                  type="text"
                  placeholder=""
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
                  style={{ padding: "1rem", margin: "0px" }}
                >
                  Is Contact Address same as above?
                </label>
              </div>
              <div className="form-checkbox-group">
                <input type="checkbox" onChange={handleDataChange} />
                <label
                  className="form-label"
                  htmlFor="teleTransmission"
                  style={{ padding: "1rem", margin: "0px" }}
                >
                  Use this Mobile Number for Omni Channel
                </label>
              </div>
            </div>

            {/* Contact Address  */}
            <h3 className="form-section-title">Contact Address</h3>
            <div className="form-section-content-container-three">
              <div className="form-section-content">
                <label className="form-label">Current Country</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Foreign VDC/ Municipality
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">Foreign City/District</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Foreign State</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  House Number
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Ward Number
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Street/Tole
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-checkbox-group">
                <input type="checkbox" onChange={handleDataChange} />
                <label
                  className="form-label"
                  style={{ padding: "1rem", margin: "0px" }}
                >
                  Is the Head Office Same as Contact Address ?
                </label>
              </div>

              <div className="form-checkbox-group">
                <input type="checkbox" onChange={handleDataChange} />
                <label
                  className="form-label"
                  style={{ padding: "1rem", margin: "0px" }}
                >
                  Is the Head Office Same as Registered Address ?
                </label>
              </div>
            </div>

            {/* Head Office Address  */}
            <h3 className="form-section-title">Head Office Address</h3>
            <div className="form-section-content-container-three">
              <div className="form-section-content">
                <label className="form-label">Head Country</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Foreign VDC/ Municipality
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">Foreign City/District</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Foreign State</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  House Number
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Ward Number
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Street/Tole
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>
            </div>

            {/* SMS and Email Details  */}
            <h3 className="form-section-title">SMS and Contact Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Mobile Number
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Email
                </label>
                <input
                  type="text"
                  placeholder=""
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
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">Registration Issue Country</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Registration District</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Registered City(For Foreign)
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Registered Office</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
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
                  onChange={handleDataChange}
                />
              </div>
            </div>

            {/* PAN Details */}
            <h3 className="form-section-title">PAN Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  PAN/VAT Number
                </label>
                <input
                  type="text"
                  placeholder=""
                  className="form-input"
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">PAN Country of Issue</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Plan Place of Issue</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  PAN Place of Issue(For Foreign)
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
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
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label className="form-label">PAN Date of Issue</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>
            </div>
          </div>

          {/* Beneficiary and ShareHolder Details  */}
          <div className="form-section">
            <h3 className="form-section-title">
              Beneficiary and ShareHolder Details
            </h3>

            <div className="form-section-content-container-single">
              <div className="form-section-content">
                <label className="form-label">
                  Do you have any shareholders in Organixation ?
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>
            </div>
          </div>

          {/* Other Details  */}
          <div className="form-section">
            {/* Company Details  */}
            <h3 className="form-section-title">Company Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Number of Branches</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Address of Branches</label>
                <textarea className="text-area" name="" id=""></textarea>
              </div>

              <div className="form-section-content">
                <label className="form-label">Source of Funds</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Operation Mode of Account</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Special Instructions Any</label>
                <textarea className="text-area" name="" id=""></textarea>
              </div>
            </div>

            {/* Other Information Details  */}
            <h3 className="form-section-title">Other Information Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Annual Income</label>
                <input className="form-input" onChange={handleDataChange} />
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Anticipated transactions amount per year
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Anticipated No. of transaction for year
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Audited Financial of Last Fiscal Year Submitted ?
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Non-Residentail Account</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Interested Tax:Exempted</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">
                  Do you haev more than one Directors/Signatories
                </label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>
            </div>
          </div>

          {/* For Multiple Directors/Signatories */}
          <div className="form-section">
            <h3 className="form-section-title">
              For Multiple Directors/Signatories
            </h3>

            {/* For Multiple Directors/Signatories */}
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Customer Relationshit</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">CIF ID</label>
                <input
                  type="text"
                  className="form-input"
                  disabled
                  onChange={handleDataChange}
                />
              </div>

              {/* Empty Div to Fetch Customer Data  */}
              <div className="form-section-content"></div>

              <div className="form-section-content">
                <label className="form-label">Position</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Solutation</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="" disabled>
                    Select
                  </option>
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
                <label className="form-label">Full Name (In Nepali)</label>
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
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="export">EXPORT LC</option>
                  <option value="import">IMPORT LC</option>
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
                  <select className="form-select" onChange={handleDataChange}>
                    <option value="" disabled>
                      Select
                    </option>
                    <option value="export">EXPORT LC</option>
                    <option value="import">IMPORT LC</option>
                  </select>
                </div>

                <div className="form-section-content">
                  <label className="form-label">VDC/Municipality Free</label>
                  <input
                    type="text"
                    className="form-input"
                    onChange={handleDataChange}
                  />
                </div>

                <div className="form-section-content">
                  <label className="form-label">Permanent District Free</label>
                  <select className="form-select" onChange={handleDataChange}>
                    <option value="" disabled>
                      Select
                    </option>
                    <option value="export">EXPORT LC</option>
                    <option value="import">IMPORT LC</option>
                  </select>
                </div>

                <div className="form-section-content">
                  <label className="form-label">Permanent Province Free</label>
                  <select className="form-select" onChange={handleDataChange}>
                    <option value="" disabled>
                      Select
                    </option>
                    <option value="export">EXPORT LC</option>
                    <option value="import">IMPORT LC</option>
                  </select>
                </div>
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
                  <label className="form-label">Home Phone (Landline)</label>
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
              <h3 className="form-section-title">Permanent Address</h3>
              <div className="form-section-content-container-single pb-0">
                <div className="form-section-content">
                  <label className="form-label">Country</label>
                  <select className="form-select" onChange={handleDataChange}>
                    <option value="" disabled>
                      Select
                    </option>
                    <option value="export">EXPORT LC</option>
                    <option value="import">IMPORT LC</option>
                  </select>
                </div>

                <div className="form-section-content">
                  <label className="form-label">VDC/Municipality Free</label>
                  <input
                    type="text"
                    className="form-input"
                    onChange={handleDataChange}
                  />
                </div>

                <div className="form-section-content">
                  <label className="form-label">Present District Free</label>
                  <select className="form-select" onChange={handleDataChange}>
                    <option value="" disabled>
                      Select
                    </option>
                    <option value="export">EXPORT LC</option>
                    <option value="import">IMPORT LC</option>
                  </select>
                </div>

                <div className="form-section-content">
                  <label className="form-label">Present Province Free</label>
                  <select className="form-select" onChange={handleDataChange}>
                    <option value="" disabled>
                      Select
                    </option>
                    <option value="export">EXPORT LC</option>
                    <option value="import">IMPORT LC</option>
                  </select>
                </div>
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
                  <label className="form-label">Home Phone (Landline)</label>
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
          </div>
          <div className="form-section">
            <OnBoardingTable
              onSubmit={handleBeneficialOwnerDetails}
            />
          </div>

        </div>
      </form>
    </>
  );
};

export default CorporateOnBoardingForm;
