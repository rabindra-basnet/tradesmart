import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiFilter } from "react-icons/fi";
import { BiMenuAltLeft, BiSlider } from "react-icons/bi";

const SMEBPM = ({ user }) => {
  const navigate = useNavigate();

  const [smeData, setSmeData] = useState([]);
  const [filteredSmeData, setFilteredSmeData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [showTable, setShowTable] = useState(false);

  // Fetch LC data on component mount
  useEffect(() => {
    const fetchLCData = async () => {
      // const url1 = `http://192.168.10.3/api/resource/Letter of Credit?fields=["*"]&filters=[[\"owner\", \"=\", \"${user}\"]]&limit=50&order_by=name&as_dict=true`;
      const fetch_sme_url = `http://192.168.10.3/api/method/online_lc.api.fetch_sme_data`;
      const authorazationToken = import.meta.env.VITE_API_KEY;

      try {
        const response = await fetch(fetch_sme_url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Cookie: `sid=bbc62a96cd456056cdfcbb683a99c8ce80dd2f30329cfa138518e82a; system_user=yes; full_name=Administrator; user_id=Administrator`,
            Authorization: authorazationToken,
          },
          body: JSON.stringify({
            owner: user,
            limit: 50,
          }),
        });

        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        setSmeData(data.message.data || []);
        setFilteredSmeData(data.message.data || []);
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
    navigate("/onlinelc/tradesmart/lc-issuance/lc-issuance-apply", {
      state: { reuseLcRowData },
    });
  };

  // Handle "Edit" button click
  const handleEditClick = (editSMERowData) => {
    navigate("/onlinelc/lendsmart/sme/sme-form", {
      state: { editSMERowData },
    });
  };

  // Status map for filtering
  const statusMap = useMemo(
    () => ({
      pending: 0,
      completed: 1,
      cancel: 2,
    }),
    []
  );

  // Filter data based on active tab
  useEffect(() => {
    const filteredByTab =
      activeTab === "all"
        ? smeData
        : smeData.filter(
            (smedata) => smedata.docstatus === statusMap[activeTab]
          );

    const filteredBySearch = filteredByTab.filter((data) =>
      data.client_name?.toLowerCase().includes(searchTerm)
    );

    setFilteredSmeData(filteredBySearch);
  }, [activeTab, searchTerm, smeData, statusMap]);

  // Handle tab change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleCheckStatus = () => {
    alert("SME registration In-progress");
  };

  return (
    <div className="feature-page-container">
      <h1 className="feature-heading">Small and Middle Enterprises (SME)</h1>
      <label className="feature-subheading">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;SME is a type of financing that helps
        small or medium-sized businesses grow and invest in their operations.
        SME loans can be used for a variety of purposes, including: Launching a
        new business, Expanding an existing business, Buying new equipment, and
        Meeting short- or long-term working capital needs.
      </label>
      <div className="apply-reuse-btn-row">
        {/* New LC Button */}
        <Link to="/onlinelc/lendsmart/sme/sme-form">
          <button className="apply-button">Apply SME</button>
        </Link>
        {/* <Link to="/onlinelc/lendsmart/sme/sme-form"> */}
        <button className="reuse-button" onClick={handleCheckStatus}>
          Check Status
        </button>
        </div>
        {" "}
        {/* </Link> */}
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


        {/* Main table  */}
        <div div className="table-container">
          {filteredSmeData.length > 0 ? (
            <table className="table-child-container">
              <thead>
                <tr className="table-rows">
                  <th className="table-heading">ID</th>
                  <th className="table-heading">Client Name</th>
                  <th className="table-heading">Follow Up Date</th>
                  <th className="table-heading">Status</th>
                  <th className="table-heading">Actions</th>
                </tr>
              </thead>
              <tbody className="table-body">
                {filteredSmeData.map((smetabledata, index) => (
                  <tr key={index} className="table-body-rows">
                    <td className="table-body-data">{smetabledata.name}</td>
                    <td className="table-body-data">
                      {smetabledata.client_name}
                    </td>
                    <td className="table-body-data">
                      {smetabledata.follow_up_date}
                    </td>
                    <td className="table-body-data">
                      {Object.keys(statusMap).find(
                        (key) => statusMap[key] === smetabledata.docstatus
                      ) || "Unknown Status"}
                    </td>
                    <td className="table-body-data  content-center">
                      {smetabledata.docstatus == 0 ? (
                        <button
                          className="table-body-data-buttons"
                          onClick={() => handleEditClick(smetabledata)}
                        >
                          {/* <BiEdit /> */}
                          Edit
                        </button>
                      ) : (
                        <button className="table-body-data-buttons">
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

export default SMEBPM;
