import React, { useState } from "react";

const OnBoardingDialogBox = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    customer_relation: "",
    shareholder_type: "",
    company_name: "",
    ownership_per: "",
    share_type: "",
    firstName: "",
    middleName: "",
    lastName: "",
    fullName: "",
    fathersName: "",
    mothersName: "",
    grandfatherName: "",
    spouseName: "",
    country: "",
    municipalityArea: "",
    cityDistrict: "",
    wardNo: "",
    buildingApartmentNumber: "",
    streetName: "",
    telephoneNumber: "",
    mobileCode: "",
    mobileNumber: "",
    email: "",
    nationality: "",
    maritalStatus: "",
    occupation: "",
    dateOfBirth: "",
  });

  const handleDataChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    if (formData.firstName) {
      onSubmit(formData);
      setFormData({});
      onClose();
    } else {
      alert("Please fill in all required fields!");
    }
  };

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <div className="bg-white p-4 rounded-lg max-h-[80vh] overflow-y-auto w-[90%] sm:w-[70%]">
          <div className="form-section">
            <h3 className="form-section-title">ShareHolder Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Customer Relation</label>
                <select
                  class="form-select"
                  name="customer_relation"
                  value={formData.customer_relation}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="NON-EXISTING">NON-EXISTING</option>
                  <option value="EXISTING">EXISTING</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">SharHolder Type</label>
                <select
                  class="form-select"
                  name="shareholder_type"
                  value={formData.shareholder_type}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="INDIVIDUAL">INDIVIDUAL (DIRECT OWNER)</option>
                  <option value="COMPANY">COMPANY (INDIRECT OWNERS)</option>
                </select>
              </div>
            </div>
            {formData.shareholder_type == "COMPANY" ? (
              <div className="form-section-content-container pt-0">
                <div className="form-section-content">
                  <label htmlFor="" className="form-label">
                    Company Name
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    name="company_name"
                    value={formData.company_name}
                    onChange={handleDataChange}
                  />
                </div>
                <div className="form-section-content">
                  <label htmlFor="" className="form-label">
                    Indirect Ownership (%)
                  </label>
                  <input
                    type="number"
                    className="form-input"
                    name="ownership_per"
                    value={formData.ownership_per}
                    onChange={handleDataChange}
                  />
                </div>
              </div>
            ) : formData.shareholder_type == "INDIVIDUAL" ? (
              <div className="form-section-content-container pt-0">
                <div className="form-section-content">
                  <label htmlFor="" className="form-label">
                    Direct Ownership (%)
                  </label>
                  <input
                    type="number"
                    className="form-input"
                    name="ownership_per"
                    value={formData.ownership_per}
                    onChange={handleDataChange}
                  />
                </div>
              </div>
            ) : (
              ""
            )}

            <div className="form-section-content-container-three pt-0">
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  First Name <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  name="firstName"
                  placeholder="Enter First Name"
                  value={formData.firstName}
                  onChange={handleDataChange}
                  required
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Middle Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  name="middleName"
                  placeholder="Enter Middle Name"
                  value={formData.middleName}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Last Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  name="lastName"
                  placeholder="Enter Last Name"
                  value={formData.lastName}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  name="fullName"
                  placeholder="Enter Full Name"
                  value={formData.fullName}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Father's Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  name="fathersName"
                  placeholder="Enter Father's Name"
                  value={formData.fathersName}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Mother's Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  name="mothersName"
                  placeholder="Enter Mother's Name"
                  value={formData.mothersName}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  GrandFather's Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  name="grandfatherName"
                  placeholder="Enter Grandfather's Name"
                  value={formData.grandfatherName}
                  onChange={handleDataChange}
                />
              </div>

              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Spouse Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  name="spouseName"
                  placeholder="Enter Spouse Name"
                  value={formData.spouseName}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Address</h3>
            <div className="form-section-content-container-three">
              {/* Country */}
              <div className="form-section-content">
                <label className="form-label">Country</label>
                <select
                  className="form-select"
                  name="country"
                  value={formData.country}
                  onChange={handleDataChange}
                >
                  <option value="">Select Country</option>
                  <option value="UAE">United Arab Emirates</option>
                  <option value="SAUDI">Saudi Arabia</option>
                  <option value="QATAR">Qatar</option>
                  <option value="OMAN">Oman</option>
                </select>
              </div>

              {/* Municipality/Area */}
              <div className="form-section-content">
                <label className="form-label">Municipality/Area</label>
                <input
                  type="text"
                  placeholder="Enter Municipality or Area"
                  className="form-input"
                  name="municipalityArea"
                  value={formData.municipalityArea}
                  onChange={handleDataChange}
                />
              </div>

              {/* City/District */}
              <div className="form-section-content">
                <label className="form-label">City/District</label>
                <select
                  className="form-select"
                  name="cityDistrict"
                  value={formData.cityDistrict}
                  onChange={handleDataChange}
                >
                  <option value="">Select City or District</option>
                  <option value="DUBAI">Dubai</option>
                  <option value="ABU DHABI">Abu Dhabi</option>
                  <option value="SHARJAH">Sharjah</option>
                  <option value="AJMAN">Ajman</option>
                </select>
              </div>

              {/* Ward No. */}
              <div className="form-section-content">
                <label className="form-label">Ward No.</label>
                <select
                  className="form-select"
                  name="wardNo"
                  value={formData.wardNo}
                  onChange={handleDataChange}
                >
                  <option value="">Select Ward Number</option>
                </select>
              </div>

              {/* Building/Apartment Number */}
              <div className="form-section-content">
                <label className="form-label">Building/Apartment Number</label>
                <input
                  type="text"
                  placeholder="Enter Building or Apartment Number"
                  className="form-input"
                  name="buildingApartmentNumber"
                  value={formData.buildingApartmentNumber}
                  onChange={handleDataChange}
                />
              </div>

              {/* Street Name */}
              <div className="form-section-content">
                <label className="form-label">Street Name</label>
                <input
                  type="text"
                  placeholder="Enter Street Name"
                  className="form-input"
                  name="streetName"
                  value={formData.streetName}
                  onChange={handleDataChange}
                />
              </div>

              {/* Telephone Number */}
              <div className="form-section-content">
                <label className="form-label">Telephone Number</label>
                <input
                  type="text"
                  placeholder="Enter Telephone Number"
                  className="form-input"
                  name="telephoneNumber"
                  value={formData.telephoneNumber}
                  onChange={handleDataChange}
                />
              </div>

              {/* Mobile Code */}
              <div className="form-section-content">
                <label className="form-label">Mobile Code</label>
                <input
                  type="text"
                  placeholder="e.g., +971"
                  className="form-input"
                  name="mobileCode"
                  value={formData.mobileCode}
                  onChange={handleDataChange}
                />
              </div>

              {/* Mobile Number */}
              <div className="form-section-content">
                <label className="form-label">Mobile Number</label>
                <input
                  type="text"
                  placeholder="Enter Mobile Number"
                  className="form-input"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleDataChange}
                />
              </div>

              {/* Email (Mandatory Field) */}
              <div className="form-section-content">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  placeholder="e.g., abc@gmail.com"
                  className="form-input"
                  name="email"
                  value={formData.email}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Other Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Nationality</label>
                <select
                  class="form-select"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="NEPALESE">NEPALESE</option>
                  <option value="AMERICAN">AMERICAN</option>
                  <option value="EMIRATIS">EMIRATIS</option>
                  <option value="INDIAN">INDIAN</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label">Maritial Status</label>
                <select
                  class="form-select"
                  name="maritalStatus"
                  value={formData.maritalStatus}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="Married">Married</option>
                  <option value="Unmarried">Unmarried</option>
                </select>
              </div>
              <div className="form-section-content">
                <label className="form-label">Occupation</label>
                <select
                  class="form-select"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleDataChange}
                >
                  <option value="">Select</option>
                  <option value="UNEMPLOYED">UNEMPLOYED</option>
                  <option value="SALARIED">SALARIED</option>
                  <option value="SELF EMPLOYED">SELF EMPLOYED</option>
                </select>
              </div>
              <div className="form-section-content">
                <label htmlFor="" className="form-label">
                  Date of Birth (AD)
                </label>
                <input
                  type="date"
                  className="form-input"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleDataChange}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button" // Add this to prevent default form submission
              onClick={onClose}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md mr-2"
            >
              Cancel
            </button>
            <button
              type="button" // Add this to prevent default form submission
              onClick={handleSubmit}
              className="bg-blue-500 text-white px-4 py-2 rounded-md"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OnBoardingDialogBox;
