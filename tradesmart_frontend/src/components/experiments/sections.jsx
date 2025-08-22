<h3 className="form-section-title">Applicant Details</h3>;

// Select Section
<div className="form-section-content">
  <label className="form-label">Type</label>
  <select
    class="form-select"
    name=""
    value={formData.data}
    onChange={handleDataChange}
  >
    <option value="">Select</option>
    <option value="EXISTING">EXISTING</option>
    <option value="NON-EXISTING">NON-EXISTING</option>
  </select>
</div>;

// Input Section
<div className="form-section-content">
  <label htmlFor="" className="form-label">
    Type
  </label>
  <input
    type="text"
    className="form-input"
    name=""
    value={formData.data}
    onChange={handleDataChange}
  />
</div>;
