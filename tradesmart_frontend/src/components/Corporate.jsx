import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./css/Corporate.css";
import EditDialog from "./EditDialog";

const Corporate = ({ onToggleStatus, user }) => {
  const [corporateData, setCorporateData] = useState([]);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [currentRowData, setCurrentRowData] = useState(null);

  //Fetch the data to show in the table
  useEffect(() => {
    const fetchCorporateData = async () => {
      // const url1 = `http://192.168.10.3/api/resource/Corporate?fields=["*"]&filters=[[\"owner\", \"=\", \"${user}\"]]&limit=50&order_by=name&as_dict=true`;
      const fetch_corporate_url = `http://192.168.10.3:8001/api/method/online_lc.api.fetch_corporate_data`;
      const authorazationToken = import.meta.env.VITE_API_KEY;

      try {
        const response = await fetch(fetch_corporate_url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Cookie: `sid=bc62a96cd456056cdfcbb683a99c8ce80dd2f30329cfa138518e82a; system_user=yes; full_name=Administrator; user_id=Administrator`,
            Authorization: authorazationToken,
          },
          body: JSON.stringify({
            owner: user, // Pass the logged-in user's email or identifier
            limit: 50,
          }),
        });

        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        setCorporateData(data.message.data || []);
        console.log("Fetched data:", data.message); // Debugging line
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(error.message);
      }
    };

    fetchCorporateData();
  }, [user]);

  const handleEditClick = (row) => {
    setCurrentRowData(row);
    setIsEditing(true);
  };

  const handleUpdate = (updatedRow) => {
    setCorporateData((prevData) =>
      prevData.map((row) => (row.name === updatedRow.name ? updatedRow : row))
    );
    setIsEditing(false);
  };

  return (
    <div className="feature-page-container">
      <h1 className="feature-heading">Corporate Accounts</h1>
      <div className="feature-subheading">
        Please fill out the details below to complete the corporate registration
        process. Ensure all information is accurate and complete for successful
        registration.
      </div>
      <Link to="/tradesmart_frontend/tradesmart/corporate/corporate-registration">
        <button className="apply-button">Add Corporate Account</button>
      </Link>

      {error ? (
        <p className="error-message">Error: {error}</p>
      ) : (
        <div className="table-container">
          <table className="table-child-container">
            <thead>
              <tr className="table-rows">
                <th className="table-heading">Request ID</th>
                <th className="table-heading">Company Name</th>
                <th className="table-heading">Account Number</th>
                <th className="table-heading">Email</th>
                <th className="table-heading text-center">Status</th>
              </tr>
            </thead>

            {corporateData.length != 0 ? (
              <tbody className="table-body">
                {corporateData.map((data, index) => (
                  <tr key={index} className="table-body-rows">
                    <td className="table-body-data">{data.name}</td>
                    <td className="table-body-data">{data.company_name}</td>
                    <td className="table-body-data">
                      {data.company_name}
                    </td>{" "}
                    {/* Assuming company_name is the account number */}
                    <td className="table-body-data">{data.authorized_email}</td>
                    <td className="table-body-data aliign-middle">
                      {data.docstatus == 0 ? (
                        <button
                          className="table-body-data-buttons"
                          onClick={() => handleEditClick(data)}
                        >
                          Edit
                        </button>
                      ) : (
                        <p>Uneditable</p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            ) : (
              ""
            )}
          </table>
          {corporateData.length === 0 ? (
            <div className="text-center p-4 text-lg">No Data Found</div>
          ) : (
            ""
          )}
        </div>
      )}
      {isEditing && (
        <EditDialog
          rowData={currentRowData}
          onClose={() => setIsEditing(false)}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  );
};

export default Corporate;
