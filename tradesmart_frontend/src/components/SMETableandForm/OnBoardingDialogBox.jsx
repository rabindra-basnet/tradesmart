import React, { useState } from "react";

const OnBoardingDialogBox = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    relation: "",
    position: "",
    fullName: "",
    fatherName: "",
    motherName: "",
  });

  const handleChange = (e) => {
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
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h3 className="text-lg font-semibold mb-4">Add Beneficial Owner</h3>
        <div className="mb-4">
          <label className="block text-sm mb-2">Customer Relation</label>
          <input
            type="text"
            name="relation"
            value={formData.relation}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-2">Position</label>
          <input
            type="text"
            name="position"
            value={formData.position}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-2">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-2">Father's Name</label>
          <input
            type="text"
            name="fatherName"
            value={formData.fatherName}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-2">Mother's Name</label>
          <input
            type="text"
            name="motherName"
            value={formData.motherName}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          />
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
  );
};

export default OnBoardingDialogBox;
