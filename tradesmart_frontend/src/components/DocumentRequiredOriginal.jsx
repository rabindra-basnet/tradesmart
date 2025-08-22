<div className="form-group">
<h3 className="form-section-title">DOCUMENTS REQUIRED</h3>

{/* 1 */}
<div className="document-section">
  <div className="document-form-field">
    <label>1.</label>
    <label>
      <input type="checkbox" /> Signed <input type="checkbox" />{" "}
      Commercial Invoice
      <input type="checkbox" /> Tax Invoice in{" "}
      <input type="number" className="form-input" onChange={(e) => setCustomOriginal(e.target.value)} /> Original/s and
      <input type="number" className="form-input" onChange={(e) => setCustomCeroriginNoOfCopies(e.target.value)} /> Copy/ies
    </label>
  </div>
</div>

{/* 2 */}
<div className="document-section">
  <div className="document-form-field">
    <label>2.</label>
    <label>Transportation Document</label>
  </div>

  {/* A */}
  <div className="sub-document form-row">
    <div className="document-form-field">
      <label>A.</label>
      <label>
        <input type="radio" name="transport" />
        For Land
      </label>
    </div>
    <div className="document-form-field">
      <label className="document-margin">
        Lorry Receipt/Truck Receipt/Consignment Note Original
        Consignee Copy In
        <input type="number" className="form-input" />
        Original/s and
        <input type="number" className="form-input" /> Copies Issued
        by Carrier or its Authorized Agent Consigned to Global IME
        Bank Limited Nepal Marked
      </label>
    </div>
  </div>
  <div className="form-radio-group document-margin">
    <input
      type="radio"
      id="partialShipmentAllowed"
      name="partialShipment"
    />
    <label htmlFor="partialShipmentAllowed">Freight Prepared</label>
    <input
      type="radio"
      id="partialShipmentNotAllowed"
      name="partialShipment"
    />
    <label htmlFor="partialShipmentNotAllowed">
      To collect and notify applicant
    </label>
  </div>

  {/* B */}
  <div className="sub-document form-row">
    <div className="document-form-field">
      <label>B.</label>
      <label>
        <input type="radio" name="transport" />
        For Sea
      </label>
    </div>
    <div className="document-form-field document-margin">
      <label>
        3/3 Set of Original Clean Shipped On Board Ocean/Multimodal
        Bill of Landing Issued by Carrier or its Authorized Agent Made
        Out to the Order of Global IME Bank Limited Nepal Marked
      </label>
    </div>
  </div>
  <div className="form-radio-group document-margin">
    <input
      type="radio"
      id="partialShipmentAllowed"
      name="partialShipment"
    />
    <label htmlFor="partialShipmentAllowed">Freight Prepared</label>
    <input
      type="radio"
      id="partialShipmentNotAllowed"
      name="partialShipment"
    />
    <label htmlFor="partialShipmentNotAllowed">
      To collect and notify applicant
    </label>
  </div>

  {/* C */}
  <div className="sub-document form-row">
    <div className="document-form-field">
      <label>C.</label>
      <label>
        <input type="radio" name="transport" />
        FOR AIR
      </label>
    </div>
    <div className="document-form-field document-margin">
      <label>
        Air Waybill (Original 3 for Shipper) Issued by Carrier or its
        Authorized Agent Consigned to Global IME Bank Limited Nepal,
        Marked
      </label>
    </div>
  </div>
  <div className="form-radio-group document-margin">
    <input
      type="radio"
      id="partialShipmentAllowed"
      name="partialShipment"
    />
    <label htmlFor="partialShipmentAllowed">Freight Prepared</label>
    <input
      type="radio"
      id="partialShipmentNotAllowed"
      name="partialShipment"
    />
    <label htmlFor="partialShipmentNotAllowed">
      To collect and notify applicant
    </label>
  </div>

  {/* D */}
  <div className="sub-document form-row">
    <div className="document-form-field">
      <label>D.</label>
      <label>
        <input type="radio" name="transport" />
        FOR RAIL
      </label>
    </div>
    <div className="document-form-field document-margin">
      <label>
        Copy of Railway Receipt Made Out to the Order of Global IME
        Bank Limited, Nepal and Marked Paid
      </label>
    </div>
  </div>
</div>

{/* 3 */}
<div className="document-section">
  <div className="document-form-field">
    <label>3.</label>
    <label>
      <input type="checkbox" /> Certificate of{" "}
      <input type="number" className="form-input" /> Origin in
      <input type="number" className="form-input" /> Original/s and
      <input type="number" className="form-input" /> Copy/ies Issued
      by
      <input type="checkbox" /> <span>Beneficiary</span>
      <input type="checkbox" /> <span>Chamber of Commerce</span>
      <input type="checkbox" /> <span>Government Authority</span>
      <input type="checkbox" /> <span>Other (Specify)</span>
      <input type="text" className="form-input" />
    </label>
  </div>
</div>

{/* 4 */}
<div className="document-section">
  <div className="document-form-field">
    <label>4.</label>
    <label>
      <input type="checkbox" /> Packing List in
      <input type="number" className="form-input" /> Original/s and
      <input type="number" className="form-input" /> Copy/ies
    </label>
  </div>
</div>

{/*5*/}
<div className="document-section">
  <div className="document-form-field">
    <label>5.</label>
    <label>
      <input type="checkbox" /> Weight List in
      <input type="number" className="form-input" /> Original/s and
      <input type="number" className="form-input" /> Copy/ies
    </label>
  </div>
</div>

{/*6*/}
<div className="document-section">
  <div className="document-form-field">
    <label>6.</label>
    <label>
      <input type="checkbox" /> Insurance Policy or Certificate in
      <input type="number" className="form-input" /> Original/s and
      <input type="number" className="form-input" /> Copy/ies issued
      by insurance company in favor of Global IME Bank Limited, Nepal,
      mentioning that any claims shall be payable in Nepal in the
      currency of credit for invoice value plus 10 percent, covering
      the following risks as per Institute Cargo:
      <br />
      <input type="checkbox" /> <span>Clause 'A (All Risks)</span>
      <input type="checkbox" />{" "}
      <span>Institute Inland Transit Clause A</span>
      <input type="checkbox" /> <span>Air Risk</span>
      <input type="checkbox" /> <span>Marine Risk</span>
      <input type="checkbox" /> Institute War Clause SRCC TPND,
      Transshipment Risks (if applicable), Irrespective of Percentage
      and Covering
      <br />
      <span>All Risks Including Road Risks up to</span>{" "}
      <input type="number" className="form-input" />
    </label>
  </div>
</div>

{/*7*/}
<div className="document-section">
  <div className="document-form-field">
    <label>7.</label>
    <label>
      <input type="checkbox" /> Other Documents (if applicable, please
      keep bullet wise)
      <input type="text" className="form-input" />
    </label>
  </div>
  <div className="document-form-field document-margin">
    <label>
      <input type="checkbox" />{" "}
      <span>Documents (file upload required)</span>
      <input type="file" />
    </label>
  </div>
</div>
</div>