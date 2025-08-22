import React, { useState } from "react";
import OnBoardingDialogBox from "./OnBoardingDialogBox";
import { FiTrash } from "react-icons/fi";

const ExistingBorrowingArrangement = ({ onSubmit }) => {
  const [data, setData] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // Search input state
  const [selectedRows, setSelectedRows] = useState(new Set()); // Tracks selected rows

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
      row.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.relation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="table-top flex gap-6 pt-4">
        <label htmlFor="" className="form-label text-ceter">
          Existing Borrowing Arrangement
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
            <th className="border border-gray-300 px-4 py-2">
              Customer Relation
            </th>
            <th className="border border-gray-300 px-4 py-2">Position</th>
            <th className="border border-gray-300 px-4 py-2">Full Name</th>
            <th className="border border-gray-300 px-4 py-2">Father's Name</th>
            <th className="border border-gray-300 px-4 py-2">Mother's Name</th>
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
                  {row.relation}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.position}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.fullName}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.fatherName}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {row.motherName}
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
        <OnBoardingDialogBox
          onClose={() => setIsDialogOpen(false)}
          onSubmit={handleAddData}
        />
      )}
    </div>
  );
};

export default ExistingBorrowingArrangement;
