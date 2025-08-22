import React, { useState } from "react";

const OnBoardingDialogBox = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    relation: "",
    position: "",
    fullName: "",
    fatherName: "",
    motherName: "",
  });

  const handleDataChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    if (formData.fullName && formData.position) {
      onSubmit(formData);
      setFormData({
        relation: "",
        position: "",
        fullName: "",
        fatherName: "",
        motherName: "",
      });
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
            <h3 className="form-section-title">Beneficial Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Customer Relation</label>
                <select
                  class="form-select"
                  name=""
                  value={formData.data}
                  onChange={handleDataChange}
                >
                  <option value="" disabled>
                    Select
                  </option>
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
                  <option value="INDIVIDUAL">INDIVIDUAL</option>
                  <option value="COMPANY">COMPANY</option>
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
                    name=""
                    value={formData.data}
                    onChange={handleDataChange}
                  />
                </div>

                <div className="form-section-content">
                  <label className="form-label">Share Type</label>
                  <select
                    class="form-select"
                    name="share_type"
                    value={formData.share_type}
                    onChange={handleDataChange}
                  >
                    <option value="">Select</option>
                    <option value="DIRECT">DIRECT OWNERSHIP</option>
                    <option value="INDIRECT">INDIRECT OWNERSHIP</option>
                  </select>
                </div>

                {formData.shareholder_type == "COMPANY" &&
                formData.share_type == "DIRECT" ? (
                  <div className="form-section-content">
                    <label htmlFor="" className="form-label">
                      Direct Ownership (%)
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      name=""
                      value={formData.data}
                      onChange={handleDataChange}
                    />
                  </div>
                ) : formData.share_type == "INDIRECT" ? (
                  <div className="form-section-content">
                    <label htmlFor="" className="form-label">
                      Indirect Ownership (%)
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      name=""
                      value={formData.data}
                      onChange={handleDataChange}
                    />
                  </div>
                ) : (
                  ""
                )}
              </div>
            ) : (
              <div className="form-section-content-container-three pt-0">
                <div className="form-section-content">
                  <label htmlFor="" className="form-label">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    name=""
                    value={formData.data}
                    onChange={handleDataChange}
                  />
                </div>

                <div className="form-section-content">
                  <label htmlFor="" className="form-label">
                    Middle Name
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    name=""
                    value={formData.data}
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
                    name=""
                    value={formData.data}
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
                    name=""
                    value={formData.data}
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
                    name=""
                    value={formData.data}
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
                    name=""
                    value={formData.data}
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
                    name=""
                    value={formData.data}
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
                    name=""
                    value={formData.data}
                    onChange={handleDataChange}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Address</h3>
            <div className="form-section-content-container-three">
              <div className="form-section-content">
                <label className="form-label">Country</label>
                <select className="form-select" onChange={handleDataChange}>
                  <option value="">Select</option>
                  <option value="UAE">United Arab Emirates</option>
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
                  <option value="ABU DHABI">Abu Dhabi</option>
                  <option value="SHARJAH">Sharjah</option>
                  <option value="AJMAN">Ajman</option>
                </select>
              </div>

              <div className="form-section-content">
                <label className="form-label">Ward No.</label>
                <select className="form-select">
                  <option value="">Select</option>
                </select>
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
                  Telephone Number
                </label>
                <input
                  type="text"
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
                  type="text"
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
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Other Details</h3>
            <div className="form-section-content-container">
              <div className="form-section-content">
                <label className="form-label">Nationality</label>
                <select
                  class="form-select"
                  name=""
                  value={formData.data}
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
                  name=""
                  value={formData.data}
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
                  name=""
                  value={formData.data}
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
                  name=""
                  value={formData.data}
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
