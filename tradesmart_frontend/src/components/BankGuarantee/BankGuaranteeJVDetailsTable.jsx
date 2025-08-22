import React, { useEffect, useState } from "react";
import { FiTrash } from "react-icons/fi";
import BankGuaranteeDialogJVDetails from "./BankGuaranteeDialogJVDetails";

const BankGuaranteeJVDetailsTable = ({ onSubmit, tabledata }) => {
  const [data, setData] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // Search input state
  const [selectedRows, setSelectedRows] = useState(new Set()); // Tracks selected rows

  useEffect(()=>{
    setData(
      tabledata
    )
  },[tabledata])

  const handleAddData = (newData) => {
    const updatedData = [...data, newData];
    setData(updatedData);
    onSubmit(updatedData); // Pass the updated data array to the parent component
  };

  const handleDeleteRows = () => {
    const updatedData = data.filter((_, index) => !selectedRows.has(index));
    setData(updatedData);
    setSelectedRows(new Set()); // Clear selected rows
    onSubmit(updatedData); // Pass the updated data array to the parent component
  };

  const toggleRowSelection = (index) => {
    const updatedSet = new Set(selectedRows);
    if (updatedSet.has(index)) {
      updatedSet.delete(index);
    } else {
      updatedSet.add(index);
    }
    setSelectedRows(updatedSet);
  };

  const filteredData = data.filter(
    (row) =>
      row.jv_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="table-top flex gap-6 pt-4">
        <label htmlFor="" className="form-label content-center">
          JV Details
        </label>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block mx-auto mb-4 p-2 border border-gray-300 rounded-md"
        />
        <button
          type="button"
          onClick={() => setIsDialogOpen(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 mb-4"
        >
          Add
        </button>

        <button
          type="button"
          onClick={handleDeleteRows}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 mb-4"
        >
          <FiTrash />
        </button>
      </div>

      <table className="mb-4 w-full border-collapse rounded-md border border-gray-300">
        <thead>
          <tr className="bg-[#e0f7fa] text-[#1a2738]">
            <th className="border border-gray-300 px-4 py-2">Select</th>
            <th className="border border-gray-300 px-4 py-2">S.N.</th>
            <th className="border border-gray-300 px-4 py-2"> Name</th>
            <th className="border border-gray-300 px-4 py-2">Address Line1</th>
            <th className="border border-gray-300 px-4 py-2">Country</th>
            <th className="border border-gray-300 px-4 py-2">Contact Number</th> 
            <th className="border border-gray-300 px-4 py-2">Email</th> 
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((row, index) => (
              <tr key={index} className="even:bg-gray-100 odd:bg-white">
                <td className="border border-gray-300 px-4 py-2 text-center">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(index)}
                    onChange={() => toggleRowSelection(index)}
                  />
                </td>
                <td className="border border-gray-300 px-4 py-2 text-center">
                  {index + 1}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.jv_name}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.address__line_1}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.country}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.contact_number}
                </td> 
                <td className="border border-gray-300 px-4 py-2">
                  {row.email}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="7"
                className="text-center border border-gray-300 px-4 py-2"
              >
                No Data Available
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Dialog Box */}
      {isDialogOpen && (
        <BankGuaranteeDialogJVDetails
          onClose={() => setIsDialogOpen(false)}
          onSubmit={handleAddData}
        />
      )}
    </div>
  );
};

export default BankGuaranteeJVDetailsTable;
