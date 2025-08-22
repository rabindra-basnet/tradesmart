import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiFilter } from "react-icons/fi";
import { BiMenuAltLeft, BiSlider } from "react-icons/bi";


const LcIssuance = ({ user }) => {
  const navigate = useNavigate();

  const [lcIssuanceData, setLcIssuanceData] = useState([]);
  const [filteredLcData, setFilteredLcData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [showTable, setShowTable] = useState(false);

  // Fetch LC data on component mount
  useEffect(() => {
    const fetchLCData = async () => {
      // const url1 = `http://192.168.10.3/api/resource/Letter of Credit?fields=["*"]&filters=[[\"owner\", \"=\", \"${user}\"]]&limit=50&order_by=name&as_dict=true`;
      const fetch_lc_url = `http://192.168.10.3:8001/api/method/tradesmart.api.fetch_lc_data`;

      const authorazationToken = import.meta.env.VITE_API_KEY;

      try {
        const response = await fetch(fetch_lc_url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Cookie: `sid=bbc62a96cd456056cdfcbb683a99c8ce80dd2f30329cfa138518e82a; system_user=yes; full_name=Administrator; user_id=Administrator`,
            Authorization: "Bearer f22c7e0d8ad50b0:e2c72513b7e429e",
          },
          body: JSON.stringify({
            owner: user, // Pass the logged-in user's email or identifier
            limit: 100,
          }),
        });

        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        setLcIssuanceData(data.message.data || []);
        setFilteredLcData(data.message.data || []);
        console.log("Fetched data:", data);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(error.message);
      }
    };

    fetchLCData();
  }, [user]);

  // Toggle modal visibility
  const handleButtonClick = () => {
    setShowTable((prevState) => !prevState);
  };

  // Handle "Reuse" button click
  const handleReuseClick = (reuseLcRowData) => {
    navigate("/tradesmart_frontend/tradesmart/lc-issuance/lc-issuance-apply", {
      state: { reuseLcRowData },
    });
  };

  // Handle "Edit" button click
  const handleEditClick = (editLcRowData) => {
    navigate("/tradesmart_frontend/tradesmart/lc-issuance/lc-issuance-apply", {
      state: { editLcRowData },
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
        ? lcIssuanceData
        : lcIssuanceData.filter(
          (issuance) => issuance.docstatus === statusMap[activeTab]
        );

    const filteredBySearch = filteredByTab.filter((data) =>
      data.applicant_name?.toLowerCase().includes(searchTerm)
    );

    setFilteredLcData(filteredBySearch);
  }, [activeTab, searchTerm, lcIssuanceData, statusMap]);

  // Handle tab change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="feature-page-container">
      <h1 className="feature-heading">LC Issuance</h1>
      <label className="feature-subheading">
        LC Issuance is a bank guarantee in international trade, ensuring the
        seller receives payment once agreed conditions are met, providing
        security for both buyer and seller.
      </label>

      <div className="apply-reuse-btn-row">
        {/* New LC Button */}
        <Link to="/tradesmart_frontend/tradesmart/lc-issuance/lc-issuance-apply">
          <button className="apply-button">Apply LC Issuance</button>
        </Link>

        {/* Reuse LC Button */}
        <div>
          <button
            onClick={handleButtonClick}
            className="reuse-button open-modal-button"
          >
            {showTable ? "Close Table" : "Reuse LC Issuance"}
          </button>

          {/*  reuse Modal */}
          {showTable && (
            <div className="modal-overlay border">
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
                        <th className="table-heading">Request Name</th>
                        <th className="table-heading">Requested Date</th>
                        <th className="table-heading">Reuse</th>
                      </tr>
                    </thead>
                    <tbody className="table-body">
                      {lcIssuanceData.map((LcIssuance, index) => (
                        <tr key={index} className="table-body-rows">
                          <td className="table-body-data">{LcIssuance.name}</td>
                          <td className="table-body-data">
                            {LcIssuance.applicant_name}
                          </td>
                          <td className="table-body-data">
                            {LcIssuance.creation.split(" ")[0]}
                          </td>
                          <td className="table-body-data">
                            <button
                              className="table-body-data-buttons"
                              onClick={() => handleReuseClick(LcIssuance)}
                            >
                              {/* <FiRefreshCcw /> */}
                              Reuse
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
      </div>

      {/* Tabs */}
      <div className="table-button-container">
        <button
          onClick={() => handleTabChange("all")}
          className={`table-button-tabs ${activeTab === "all"
            ? "bg-gray-600 text-white border-gray-600"
            : "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
            }`}
        >
          <BiMenuAltLeft />
          All
        </button>
        <button
          onClick={() => handleTabChange("pending")}
          className={`table-button-tabs ${activeTab === "pending"
            ? "bg-yellow-600 text-white border-yellow-600"
            : "bg-yellow-200 text-yellow-700 border-yellow-300 hover:bg-yellow-300"
            }`}
        >
          Pending
        </button>
        <button
          onClick={() => handleTabChange("completed")}
          className={`table-button-tabs ${activeTab === "completed"
            ? "bg-green-600 text-white border-green-600"
            : "bg-green-200 text-green-700 border-green-300 hover:bg-green-300"
            }`}
        >
          Completed
        </button>
        <button
          onClick={() => handleTabChange("cancel")}
          className={`table-button-tabs ${activeTab === "cancel"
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

      {/* Data Table */}
      <div className="table-container">
        {filteredLcData.length > 0 ? (
          <table className="table-child-container">
            <thead>
              <tr className="table-rows">
                <th className="table-heading">Request ID</th>
                <th className="table-heading">Request Name</th>
                <th className="table-heading">Requested Date</th>
                <th className="table-heading">Status</th>
                <th className="table-heading">Actions</th>
              </tr>
            </thead>
            <tbody className="table-body">
              {filteredLcData.map((LCissuance, index) => (
                <tr key={index} className="table-body-rows">
                  <td className="table-body-data">{LCissuance.name}</td>
                  <td className="table-body-data">
                    {LCissuance.applicant_name}
                  </td>
                  <td className="table-body-data">
                    {LCissuance.creation.split(" ")[0]}
                  </td>
                  <td className="table-body-data">
                    {Object.keys(statusMap).find(
                      (key) => statusMap[key] === LCissuance.docstatus
                    ) || "Unknown Status"}
                  </td>
                  <td className="table-body-data  content-center">
                    {LCissuance.docstatus == 0 ? (
                      <button
                        className="table-body-data-buttons"
                        onClick={() => handleEditClick(LCissuance)}
                      >
                        {/* <BiEdit /> */}
                        Edit
                      </button>
                    ) : (
                      <button
                        className="table-body-data-buttons"
                      // onClick={() => console.log("Preview clicked")}
                      >
                        {/* <BsEye /> */}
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

export default LcIssuance;
