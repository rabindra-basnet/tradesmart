import React, { useState } from 'react';

const GoodandServicesTable = () => {
  const [goodsDetails, setGoodsDetails] = useState([]);
  const [otherCharges, setOtherCharges] = useState([]);
  const [chargeAmount, setChargeAmount] = useState('');

  const addGoodsRecord = () => {
    setGoodsDetails([...goodsDetails, {}]);
  };

  const addChargeRecord = () => {
    setOtherCharges([...otherCharges, { chargeAmount }]);
    setChargeAmount('');
  };

  return (
    <div className="container mx-auto p-5">
      <div className="mb-5 p-4 border rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Goods and Services Details</h2>
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border border-gray-300 p-2">Goods Name</th>
              <th className="border border-gray-300 p-2">Goods Code</th>
              <th className="border border-gray-300 p-2">Goods Type</th>
              <th className="border border-gray-300 p-2">Goods Desc</th>
              <th className="border border-gray-300 p-2">No. of Units</th>
              <th className="border border-gray-300 p-2">Price per Unit</th>
            </tr>
          </thead>
          <tbody>
            {goodsDetails.map((_, index) => (
              <tr key={index}>
                <td className="border border-gray-300 p-2"><input type="text" className="border border-gray-300 w-full" placeholder="Goods Name" /></td>
                <td className="border border-gray-300 p-2"><input type="text" className="border border-gray-300 w-full" placeholder="Goods Code" /></td>
                <td className="border border-gray-300 p-2"><input type="text" className="border border-gray-300 w-full" placeholder="Goods Type" /></td>
                <td className="border border-gray-300 p-2"><input type="text" className="border border-gray-300 w-full" placeholder="Goods Desc" /></td>
                <td className="border border-gray-300 p-2"><input type="number" className="border border-gray-300 w-full" placeholder="No. of Units" /></td>
                <td className="border border-gray-300 p-2"><input type="number" className="border border-gray-300 w-full" placeholder="Price per Unit" /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={addGoodsRecord} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">Add Record</button>
      </div>

      <div className="p-4 border rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Other Charges Details</h2>
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border border-gray-300 p-2">Name</th>
              <th className="border border-gray-300 p-2">Charge Amount</th>
            </tr>
          </thead>
          <tbody>
            {otherCharges.map((_, index) => (
              <tr key={index}>
                <td className="border border-gray-300 p-2"><input type="text" className="border border-gray-300 w-full" placeholder="Charge Name" /></td>
                <td className="border border-gray-300 p-2"><input type="number" value={chargeAmount} onChange={(e) => setChargeAmount(e.target.value)} className="border border-gray-300 w-full" /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={addChargeRecord} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">Add Record</button>

        <div className="mt-4">
          <button className="bg-green-500 text-white px-4 py-2 rounded">Get Total Amt Incl Charges</button>
          <div className="mt-2">
            <label className="block">Valid Until:</label>
            <input type="text" className="border border-gray-300 w-full p-2" placeholder="DD/MM/YYYY" />
          </div>
          <div className="mt-2">
            <label className="block">Proforma Invoice / Purchase Order:</label>
            <input type="text" className="border border-gray-300 w-full p-2" />
          </div>
          <div className="mt-2">
            <label className="block">Origin of Goods:</label>
            <input type="text" className="border border-gray-300 w-full p-2" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoodandServicesTable;