import React, { useEffect, useState } from "react";

const BankGuaranteeDialogBeneficiary = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    beneficiary_name: "",
    address_line_1: "",
    form_settings_connections_no_label: "",
    address_line_3: "",
    country: "",
    contact_number:"",
    beneficiary_contact_person:"",
    email:"",
  });


  // useEffect(()=>{
  //   setFormData({

  //     ...formData,
  //     ...rowData,
      
  //   }
  //   );
  //   console.log("the row data ", rowData)
  // },[rowData])


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    if (formData.beneficiary_name && formData.email) {
      onSubmit(formData);
      setFormData({
        beneficiary_name: "",
        address_line_1: "",
        form_settings_connections_no_label: "",
        address_line_3: "",
        country: "",
        contact_number:"",
        beneficiary_contact_person:"",
        email:"",
      });
      onClose();
    } else {
      alert("Please fill in all required fields!");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[70%]">
        <h3 className="form-section-title">Add Beneficial Owner</h3>
        <div className="form-section-content-container">
          <div className="mb-4">
            <label className="block text-sm mb-2">Benficiary Name</label>
            <input
              type="text"
              name="beneficiary_name"
              value={formData.beneficiary_name}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm mb-2">Address Line 1</label>
            <input
              type="text"
              name="address_line_1"
              value={formData.address_line_1}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm mb-2">Address Line 2</label>
            <input
              type="text"
              name="form_settings_connections_no_label"
              value={formData.form_settings_connections_no_label}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm mb-2">Address Line 3</label>
            <input
              type="text"
              name="address_line_3"
              value={formData.address_line_3}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm mb-2">Country</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm mb-2">Contact Number</label>
            <input
              type="text"
              name="contact_number"
              value={formData.contact_number}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm mb-2">Beneficiary Contact Person</label>
            <input
              type="text"
              name="beneficiary_contact_person"
              value={formData.beneficiary_contact_person}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm mb-2">Email</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            />
          </div>
        </div>
        <div className="form-section-content-container-single pt-0 ">
          <div className="flex justify-end">
            <button
              type="button" 
              onClick={onClose}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md mr-2"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-blue-500 text-white px-4 py-2 rounded-md"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankGuaranteeDialogBeneficiary;
