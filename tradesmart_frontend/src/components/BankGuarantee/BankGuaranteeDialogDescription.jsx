import React, { useState } from "react";

const BankGuaranteeDialogDescription = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
      goods: "",
      typeofgoods: "",
      quantity: "",
      hscode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    const { goods, typeofgoods, quantity, hscode } = formData;
    if (goods && typeofgoods && quantity && hscode) {
      onSubmit(formData);
      setFormData({
        goods: "",
        typeofgoods: "",
        quantity: "",
        hscode: "",
      });
      onClose();
    } else {
      alert("Please fill in all required fields!");
    }
  };
  

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <div className="mb-4">
          <label className="block text-sm mb-2">Goods</label>
          <textarea
            type="text"
            name="goods"
            value={formData.goods}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-2">Type of Goods</label>
          <input
            type="text"
            name="typeofgoods"
            value={formData.typeofgoods}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-2">Quantity</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min='0'
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-2">HS Code</label>
          <input
            type="text"
            name="hscode"
            value={formData.hscode}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          />
        </div>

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
  );
};

export default BankGuaranteeDialogDescription;
