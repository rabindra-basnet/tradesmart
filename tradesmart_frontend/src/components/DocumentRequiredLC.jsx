import React, { useState } from "react";

const DocumentsForm = ({ handleDocumentRequiredDescription }) => {
  const [selectedDocument, setSelectedDocument] = useState("");
  const [dynamicFields, setDynamicFields] = useState([]);
  const [description, setDescription] = useState("");
  const [allData, setAllData] = useState("");

  const handleDocumentChange = (event) => {
    const value = event.target.value;
    setSelectedDocument(value);
    setDynamicFields(getDynamicFields(value));
  };

  const getDynamicFields = (document) => {
    switch (document) {
      case "OriginalInvoices":
        return [
          { id: "original", label: "Original", type: "text" },
          { id: "copies", label: "Number of Copies", type: "number" },
        ];
      case "CertificateOfOrigin":
        return [
          { id: "copies", label: "Number of Copies", type: "number" },
          { id: "origin", label: "Origin", type: "text" },
        ];
      case "NegotiableCleanOnboard":
        return [
          {
            id: "onboarding",
            label: "Onboarding",
            type: "select",
            options: [
              "Ocean Bills of Lading",
              "Airway Bill",
              "Others",
              "Road Consignment Note",
            ],
          },
          {
            id: "copiesFullset",
            label: "Copies/Fullset",
            type: "select",
            options: ["Copies", "Fullset"],
          },
        ];
      case "PackingList":
        return [{ id: "copies", label: "Number of Copies", type: "number" }];
      case "PoliciesOrInsurance":
        return [
          { id: "percentage", label: "Percentage", type: "number" },
          {
            id: "destination",
            label: "Covering up to destination",
            type: "select",
            options: ["Kolkota", "Nepal"],
          },
        ];
      default:
        return [];
    }
  };

  const handleAddData = () => {
    const combinedData = dynamicFields
      .map((field) => {
        const element = document.getElementById(field.id);
        return element ? `${field.label}: ${element.value}` : "";
      })
      .filter((entry) => entry) // Filter out empty entries
      .join(", ");

    const newData = `${selectedDocument}: ${combinedData}`;
    setDescription((prev) => (prev ? `${prev}\n${newData}` : newData)); // Append to the string
    handleDocumentRequiredDescription(
      description ? `${description}\n${newData}` : newData
    ); // Send updated string to parent
  };

  return (
    <div className="form-section">
      <h3 className="form-section-title">DOCUMENTS REQUIRED</h3>

      <div className="form-section-content-container pb-0">
        <div className="form-section-content">
          <label className="form-label">DOCUMENT NAME</label>
          <select
            id="documentName"
            className="form-select"
            onChange={handleDocumentChange}
          >
            <option value="">Select a document</option>
            <option value="OriginalInvoices">
              Original signed commercial invoice(s)
            </option>
            <option value="CertificateOfOrigin">Certificate of Origin</option>
            <option value="NegotiableCleanOnboard">
              Negotiable Clean ONBOARD
            </option>
            <option value="PackingList">Packing List</option>
            <option value="PoliciesOrInsurance">
              Policies or certificate of insurance in duplicate endorsed in bank
            </option>
          </select>
        </div>
        <div className="form-section-content flex">
          <button
            type="button"
            id="addDataBtn"
            className="form-button submit-button add-btn"
            onClick={handleAddData}
          >
            Add Data
          </button>
        </div>
      </div>

      {/* Dynamic Fields Section */}
      <div id="dynamicFields" className="form-section-content-container pb-0">
        {dynamicFields.map((field) => (
          <div className="form-section-content" key={field.id}>
            <label className="form-label">{field.label}</label>
            {field.type === "select" ? (
              <select id={field.id} className="form-input">
                {field.options.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                id={field.id}
                className="form-input"
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Description Section */}
      <div className="form-section-content-container-single">
        <div className="form-section-content">
          <label className="form-label">DESCRIPTION</label>
          <textarea
            id="description"
            rows="4"
            className="form-input"
            value={description}
            readOnly
            onChange={(e) => {
              handleDocumentRequiredDescription(e.target.value);
              console.log(e.target.value);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default DocumentsForm;
