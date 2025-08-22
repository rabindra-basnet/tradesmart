import React, { useState, useEffect, useMemo } from "react";
import "./css/LCIssuance.css";
import { Link, useNavigate } from "react-router-dom";
import { FiFilter, FiRefreshCcw } from "react-icons/fi";
import { BiCross, BiEdit, BiMenuAltLeft, BiSlider } from "react-icons/bi";
import { BsEye } from "react-icons/bs";

const BankGuarantee = ({ user }) => {
  const navigate = useNavigate();

  const [bankGuaranteeData, setBankGuaranteeData] = useState([]);
  const [filteredBgData, setFilteredBgData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [showTable, setShowTable] = useState(false);

  useEffect(() => {
    const fetchBgData = async () => {
      // const url1 = `http://192.168.10.3:8001/api/resource/Bank Guarantee?fields=["*"]&filters=[[\"owner\", \"=\", \"${user}\"]]&limit=50&order_by=name&as_dict=true`;
      const fetch_bg_url = `http://192.168.10.3:8001/api/method/tradesmart.api.fetch_bg_data`;
      const authorazationToken = import.meta.env.VITE_API_KEY;

      try {
        const response = await fetch(fetch_bg_url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Cookie: `sid=bbc62a96cd456056cdfcbb683a99c8ce80dd2f30329cfa138518e82a; system_user=yes; full_name=Administrator; user_id=Administrator`,
            Authorization: "Bearer f22c7e0d8ad50b0:f4472ef7930965c",
          },
          body: JSON.stringify({
            owner: user, // Pass the logged-in user's email or identifier
            limit: 50,
            include_child_tables: true, // Custom key to indicate fetching child table data
          }),
        });

        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        setBankGuaranteeData(data.message.data || []);
        setFilteredBgData(data.message.data || []);
        console.log("Fetched data:", data); // Debugging line
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(error.message);
      }
    };

    fetchBgData();
  }, [user]);

  // Handling the Reuse and Edit Button
  const handleButtonClick = () => {
    setShowTable((prevState) => !prevState); // Toggle visibility
  };

  const handleReuseClick = (reuseBgRowData) => {
    navigate("/tradesmart_frontend/tradesmart/bank-guarantee/bank-guarantee-form", {
      state: { reuseBgRowData },
    });
  };

  const handleEditClick = (editBgRowData) => {
    navigate("/tradesmart_frontend/tradesmart/bank-guarantee/bank-guarantee-form", {
      state: { editBgRowData },
    });
  };

  // Status map for filtering
  const statusMap = useMemo(() => ({
    pending: 0,
    completed: 1,
    cancel: 2,
  }), []);

  // Filter data based on active tab
  useEffect(() => {
    const filteredByTab =
      activeTab === "all"
        ? bankGuaranteeData
        : bankGuaranteeData.filter(
            (bg) => bg.docstatus === statusMap[activeTab]
          );

    const filteredBySearch = filteredByTab.filter((data) =>
      data.custom_applicant_name?.toLowerCase().includes(searchTerm)
    );
    console.log(filteredBySearch);

    setFilteredBgData(filteredBySearch);
  }, [activeTab, searchTerm]);

  // Handle tab change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="feature-page-container">
      <h1 className="feature-heading">Bank Guarantee</h1>
      <label className="feature-subheading">
        A Bank Guarantee is a financial assurance from a bank, ensuring a
        customer’s obligations to a third party are met. If the customer
        defaults, the bank covers the liability. Common in trade and contracts,
        it builds trust, mitigates risk, and ensures financial security for the
        beneficiary.
      </label>
      <div className="apply-reuse-btn-row">
        {/* New LC Button */}
        <Link to="/tradesmart_frontend/tradesmart/bank-guarantee/bank-guarantee-form">
          <button className="apply-button">Apply Bank Guarantee</button>
        </Link>

        <div>
          <button
            onClick={handleButtonClick}
            className="reuse-button open-modal-button"
          >
            {showTable ? "Close Table" : "Reuse BankGuarantee"}
          </button>

          {/* Modal */}
          {showTable && (
            <div className="modal-overlay">
              <div className="modal-content">
                <button
                  onClick={handleButtonClick}
                  className="close-modal-button"
                >
                  &times;
                </button>

                <div className="table-container">
                  <table className="table-child-container">
                    <thead>
                      <tr className="table-rows">
                        <th className="table-heading">Request ID</th>
                        <th className="table-heading">Applicant Name</th>
                        <th className="table-heading">Requested Date</th>
                        <th className="table-heading">Reuse</th>
                      </tr>
                    </thead>
                    <tbody className="table-body">
                      {bankGuaranteeData.map((bankGuarantee, index) => (
                        <tr key={index} className="table-body-rows">
                          <td className="table-body-data">
                            {bankGuarantee.name}
                            {console.log(bankGuarantee)}
                          </td>
                          <td className="table-body-data">
                            {bankGuarantee.applicant_name}
                          </td>
                          <td className="table-body-data">
                            {bankGuarantee.creation.split(" ")[0]}
                          </td>
                          <td className="table-body-data">
                            <button
                              className="table-body-data-buttons"
                              onClick={() => handleReuseClick(bankGuarantee)}
                            >
                              Renewal
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>{" "}

      {/* Tabs */}
      <div className="table-button-container">
        <button
          onClick={() => handleTabChange("all")}
          className={`table-button-tabs ${
            activeTab === "all"
              ? "bg-gray-600 text-white border-gray-600"
              : "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
          }`}
        >
          <BiMenuAltLeft />
          All
        </button>
        <button
          onClick={() => handleTabChange("pending")}
          className={`table-button-tabs ${
            activeTab === "pending"
              ? "bg-yellow-600 text-white border-yellow-600"
              : "bg-yellow-200 text-yellow-700 border-yellow-300 hover:bg-yellow-300"
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => handleTabChange("completed")}
          className={`table-button-tabs ${
            activeTab === "completed"
              ? "bg-green-600 text-white border-green-600"
              : "bg-green-200 text-green-700 border-green-300 hover:bg-green-300"
          }`}
        >
          Completed
        </button>
        <button
          onClick={() => handleTabChange("canceled")}
          className={`table-button-tabs ${
            activeTab === "canceled"
              ? "bg-red-600 text-white border-red-600"
              : "bg-red-200 text-red-700 border-red-300 hover:bg-red-300"
          }`}
        >
          Cancel
        </button>
      </div>
      {/* Filter Input */}
      <div className="table-input-container">
        <FiFilter className="text-gray-500" />
        <input
          type="text"
          className="table-input-field"
          placeholder="Filter by applicant name..."
          onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
        />
        <BiSlider className="text-gray-500" />
      </div>
      {/* Main Table  */}
      <div className="table-container">
        {filteredBgData.length > 0 ? (
          <table className="table-child-container">
            <thead>
              <tr className="table-rows">
                <th className="table-heading">Request ID</th>
                <th className="table-heading">Applicant Name</th>
                <th className="table-heading">Requested Date</th>
                <th className="table-heading">Status</th>
                <th className="table-heading">Action</th>
              </tr>
            </thead>
            <tbody className="table-body">
              {filteredBgData.map((bankGuarantee, index) => (
                <tr key={index} className="table-body-rows">
                  <td className="table-body-data">{bankGuarantee.name}</td>
                  <td className="table-body-data">
                    {bankGuarantee.applicant_name}
                  </td>
                  <td className="table-body-data">
                    {bankGuarantee.creation.split(" ")[0]}
                  </td>
                  <td className="table-body-data">
                    {Object.keys(statusMap).find(
                      (key) => statusMap[key] === bankGuarantee.docstatus
                    ) || "Unknown Status"}
                  </td>
                  <td className="table-body-data">
                    {bankGuarantee.docstatus == 0 ? (
                      <button
                        className="table-body-data-buttons"
                        onClick={() => handleEditClick(bankGuarantee)}
                      >
                        Edit
                      </button>
                    ) : (
                      <button
                        className="table-body-data-buttons"
                        // onClick={() => console.log("Preview clicked")}
                      >
                        Preview
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="table-error-data">{`No Data Available ${error}`}</p>
        )}
      </div>
    </div>
  );
};

export default BankGuarantee;
