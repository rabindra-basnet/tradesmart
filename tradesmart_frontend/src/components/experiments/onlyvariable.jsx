const [smeData, setSmeData] = useState({
  // Lead Information

  customer_relation: "",
  company_cif_id: "12345",
  client_name: "",
  experience_in_years: "",
  email: "",
  client_account_no: "",
  name_of_key_person: "",
  proposal_type: "",
  key_person_contact_no: "",
  total_amount: "",

  // Loan Information
  application_date: "",
  document_type: "",
  swap: false,
  swapping_bank: "",

  // table data

  // Business /
  business_operation: "",
  business_incorporation: "",
  registered_body: "",
  industry_classification_based_on_capital: "",
  registration_no: "",
  firm_registration_expiry_date_ad: "",
  registration_date: "",
  registration_address: "",
  communication_address: "",
  firm_registration_expiry_date_bs: "",
  is_the_company_registered_under_vat: "",

  // table data

  // // Personal Details
  // personal_details: "",
  // client_profilling_section: "",
  // age: "",
  // ownership_of_residence: "",
  // date_of_birth: "",
  // background_of_applicant: "",
  // relationship_with_bank: "",

  // Business Details
  // business_details: "",
  // business_operation: "",
  // business_incorporation: "",
  // registered_body: "",industry_classification_based_on_capital: "",
  // firm_registration_expiry_date_ad: "",
  // registration_no: "",
  // registration_address: "",
  // communication_address: "",
  // firm_registration_expiry_date_bs: "",
  // is_the_company_registered_under_vat: false,
  // registered_district: "",

  // pan_no: "",
  // pan_registration_district: "",
  // registered_municipality: "",
  // communication_address_same_as_registration_address: false,
  // pan_registration_date_ad: "",

  // // Information of the Company/Firm
  // business_nature: "",
  // business_objective: "",
  // business_activity: "",
  // management: "",
  // experience_of_proprietershareholderpartner: "",
  // supplier_information: "",
  // buyer_information: "",
  // business_capacity: "",
  // business_prospect_and_possibility: "",
  // key_person_title: "",
});

const [onBoardingData, setOnBoardingData] = useState({
  // Application details
  customer_relation: "",
  name_of_organization: "",
  name_of_organization_nepali: "",
  currency: "",
  nature_of_business: "MANUFACTURING",
  date_of_establishment: "",
  website: "",
  company_cif_id: "12345",
  nature_of_business: "",
  purpose_of_account: "",
  constitution: "",
  key_contact_person: "",
  rm_id: "",

  // company_cif_id: "",
  // purpose_of_account: "",
  // key_contact_person: "",

  // constitution: "",
  // rm_id: "",

  // // Registered address
  // registered_country: "",
  // custom_foreign_state: "",
  // street_tole: "",
  // cell_number: "",

  // foreign_vdc_municipality: "",
  // house_number: "",
  // contact_number: "",
  // email: "",
  // is_contact_address_same_as_above: false,
  // is_the_head_office_address_same_as_contact_address: false,

  // foreign_city_district: "",
  // ward_number: "",
  // use_this_mobile_number_for_omni_channel: false,

  // // Head office address
  // head_country: "",
  // foreign_state: "",
  // street_tole_custom: "",

  // foreign_vdcmunicipality: "",
  // head_house_number: "",

  // foreign_citydistrict: "",
  // ward__number: "",

  // // SMS and email address
  // mobile_number: "",
  // custom_sms_email_address: "",

  // // Registration details
  // registration_number: "",
  // registered_document: "",
  // registered_office: "",
  // select_uoce: "",
  // registered_cityfor_foreign: "",
  // document_issued_date: "",

  // // PAN details
  // panvat_number: "",
  // pan_place_of_issue: "",
  // pan_date_of_issue: "",
  // pan_country_of_issue: "",
  // pan_place_of_issue_for_foreign: "",
  // pan_id_issued_organization: "",

  // do_you_have_shareholder_in_organization: false,

  // //Beneficial Owner and Shareholder detaile
  // beneficialDetails: [],
  isShareHolder: false,
  // shareHolderDetails: [],

  // // Company details
  // number_of_branches: "",
  // source_of_funds: "",
  // special_instruction_any: "",
  // address_of_branches: "",
  // operation_mode: "",

  // // Other information details
  // annual_income: "",
  // anticipated_no_of_transaction_per_year: "",
  // non_residential_account: false,
  // do_you_have_more_than_one_directorssignatories: false,
  // anticipated_transactions_amount_per_year: "",
  // audited_financial_of_last_fiscal_year_submitted: false,
  // interest_tax_exempted: false,

  // for_multiple_directorssignatures: false,

  // // Customer relationship
  // customer_relationship: "",
  // salutation: "",
  // middle_name: "",
  // father_name: "",
  // grand_fathers_name: "",
  // nationality: "",
  // cif_id: "",
  // position: "",
  // first_name: "",
  // full_name_in_nepali: "",
  // last_name: "",
  // mother_name: "",
  // spouse_name: "",

  // // Permanent address
  // country: "",
  // custom: "",
  // permanent_district_free: "",
  // permanent_province_free: "",
  // custom_permanent_house_number: "",
  // custom_permanent_ward_number: "",
  // custom_e: "",
  // custom_permanent_mobile_number: "",
  // custom_permanent_homephone_landline: "",
  // custom_permanent_officephone_landline: "",
  // custom_permanent_email_address: "",

  // custom_present_country: "",
  // vdcmunicipality_free: "",
  // custom_present_permanent_district: "",
  // custom_permanent_province: "",
  // custom_present_house_address: "",
  // custom_present_ward_number: "",
  // custom_present_street_tole: "",
  // custom_present_mobile_number: "",
  // custom_present_homephone_landline: "",
  // custom_present_officephone_landline: "",
  // custom_present_email_address: "",

  // // Identification details
  // marital_status: "",
  // date_of_birthad: "",
  // type_of_id: "",
  // place_of_issue_citizen: "",
  // passport_no: "",
  // current_associationorganization: "",
  // address: "",
  // date_of_issue: "",
  // gender: "",
  // date_of_birth_bs: "",
  // citizenship_no: "",
  // date_of_issue_citizen: "",
  // issued_organization: "",
  // reference_no: "",
  // issued_district: "",
  // expiry_date: "",

  // // Education and other details
  // occupation: "",

  // // Document attached checklist
  // account_opening_form: "",
  registered_district: "",
  multipleDirectories: "",
});


  const [lcFormData, setLcFormData] = useState({
    // Nature of LC
    name: "",
    custom_nature_of_lc: "", // Default as empty string
    // CIF Section
    cif_id: "", // Default as empty string
    // Applicant Details
    applicant_name: "", // Default as empty string
    postal_code: "", // Default as empty string
    exim_code: "", // Default as empty string
    account_number: "", // Default as empty string
    phone: "", // Default as empty string
    pan_no: "", // Default as empty string
    applicant_address: "", // Default as empty string
    applicant_email: "", // Default as empty string
    channel: "", // Default as empty string

    // Beneficiary Details
    custom_beneficiary_name: "", // Default as empty string
    custom_city: "", // Default as empty string
    custom_email: "", // Default as empty string
    custom_acc_number: "", // Default as empty string
    custom_pan_card: "", // Default as empty string
    custom_country: "", // Default as empty string
    custom_street: "", // Default as empty string
    custom_mobile_code: "", // Default as empty string
    custom_swift_code: "", // Default as empty string
    custom_province: "", // Default as empty string
    custom_postal: "", // Default as empty string
    custom_phone_no: "", // Default as empty string
    custom_bank_name: "", // Default as empty string

    // Mode of Transmission
    custom_by_tele_transmission: false, // Default as false

    // Currency and Amount
    custom_currency: "", // Default as empty string
    custom_amount: 0, // Default as 0

    // Tolerance
    custom_type: "", // Default as empty string
    custom_percentage: 0, // Default as 0

    // Incoterm
    custom_incoterm: "", // Default as empty string
    custom_types: "", // Default as empty string
    custom_delivery_terms: "", // Default as empty string
    custom_named_place: "", // Default as empty string

    // Tenue/Payment Terms
    custom_sight: false, // Default as false
    custom_usance: false, // Default as false
    custom_mixed_payment: false, // Default as false
    custom_differed_payment: false, // Default as false
    custom_payment_details: "", // Default as empty string

    // Negotiating Bank
    custom_negotiating_bank: "", // Default as empty string

    // Partial Shipment
    custom_allowed: false, // Default as false
    custom_not_allowed: false, // Default as false

    // Custom Port of Departure/Loading
    custom_airport_of_departure: "", // Default as empty string

    // Place of Final Destination
    custom_place_of_delivery: "", // Default as empty string

    // Transshipment
    custom_allow: false, // Default as false
    custom_now_allow: false, // Default as false

    custom_by: "", // Default as empty string

    // Shipment From
    custom_ship: "", // Default as empty string

    // Port of Discharge / Airport of Destination
    custom_airport_of_destination: "", // Default as empty string

    // Custom Entry Point In Nepal
    custom_custom_entry: "", // Default as empty string
    custom_if_other_specific: "", // Default as empty string

    // Expiry / Shipment Details
    custom_latest_date_of_shipment: "", // Default as empty string
    custom_exipry_date: "", // Default as empty string
    custom_document_presentation_period: "", // Default as empty string
    custom_place_of_expiry: "", // Default as empty string

    // TT Reimbursement
    custom_reim_allow: false, // Default as false
    custom_reim_not_allow: false, // Default as false

    // Confirmation Status
    custom_without: false, // Default as false
    custom_may_add: false, // Default as false
    custom_add: false, // Default as false

    // Charges ( Only if add or may add)
    custom_applicant: false, // Default as false
    custom_beneficiary: false, // Default as false

    // Bank charges inside Nepal
    custom_appli: false, // Default as false
    custom_bene: false, // Default as false

    // Outside Nepal
    custom_app: false, // Default as false
    custom_ben: false, // Default as false
    custom_othr: false, // Default as false

    // Description, Specification and Quantity of Goods and Services
    custom_desc: "",
    custom_as_per_invoice_number: "", // Default as empty string
    custom_hs_code: "", // Default as empty string
    custom_dated: "", // Default as empty string
    custom_selected_code: "", // Default as empty string
    custom__master_goods: "", // Default as empty string
    custom_quantity: 0, // Default as 0
    custom_cd: "", // Default as empty string
    custom_rate: 0, // Default as 0

    // Custom Authorized To Debit Our Account
    custom_account_no: "", // Default as empty string

    // Document Required
    custom_description: "",

    // Custom Documents
    custom_perinv: null, // Default as false
    custom_bibini: null, // Default as false

    // Custom Advising Bank Details
    custom_advisingbank: "", // Default as empty string
  });