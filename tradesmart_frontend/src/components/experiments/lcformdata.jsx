const lcFormData = {
    //Nature of LC
    custom_nature_of_lc: customNatureOfLc,

    //CIF Section
    cif_id: cifId,

    //Applicant Details
    applicant_name: applicantName,
    postal_code: postalCode,
    exim_code: eximCode,
    account_number: accountNumber,
    phone:setPhone,
    pan_no: panNo,
    applicant_address: applicantAddress,
    applicant_email: applicantEmail,
    channel:setChannel,

    //Beneficiary Details
    custom_beneficiary_name: customBeneficiaryName,
    custom_city: customCity,
    custom_email: customEmail,
    custom_acc_number: customAccNumber,
    custom_pan_card: customPanCard,
    custom_country: customCountry,
    custom_street: customStreet,
    custom_mobile_code: customMobileCode,
    custom_swift_code: customSwiftCode,
    custom_province: customProvince,
    custom_postal: customPostal,
    custom_phone_no: customPhoneNo,
    custom_bank_name: customBankName,

    //Mode of Transmission
    custom_by_tele_transmission: customByTeleTransmission,

    //Currency and Amount
    custom_currency: customCurrency,
    custom_amount: customAmount,

    //Tolerance
    custom_type: customType,
    custom_percentage: customPercentage,

    //Incortem
    custom_incoterm: customIncoterm,
    custom_types: customTypes,
    custom_delivery_terms: customDeliveryTerms,
    custom_named_place: customNamedPlace,

    //Tenue/Payment Terms
    custom_sight: customSight,
    custom_usance: customUsance,
    custom_mixed_payment: customMixedPayment,
    custom_differed_payment: customDifferedPayment,
    custom_payment_details: customPaymentDetails,

    //Negotiating Bank
    custom_negotiating_bank: customNegotiatingBank,

    //Partial Shipment
    custom_allowed: customAllowed,
    custom_not_allowed: customNotAllowed,

    //Custom Port of Departure/Loading
    custom_airport_of_departure: customAirportOfDeparture,
   
    //Place of Final Destination
    custom_place_of_delivery: customPlaceOfDelivery,
    
    //Transshipment
    custom_allow: customAllow,
    custom_now_allow: customNowAllow,


    custom_by: customBy,

    //Shipment From
    custom_ship: customShip,

    //Port of Discharge / Airport of Destination
    custom_airport_of_destination: customAirportOfDestination,

    //Custome Entry Point In Nepal
    custom_custom_entry: customCustomEntry,
    custom_if_other_specific: customIfOtherSpecific,


    //Expiry / Shipment Details
    custom_latest_date_of_shipment: customLatestDateOfShipment,
    custom_exipry_date: customExipryDate,
    custom_document_presentation_period: customDocumentPresentationPeriod,
    custom_place_of_expiry: customPlaceOfExpiry,


    //TT Reimbursement
    custom_reim_allow: customReimAllow,
    custom_reim_not_allow: customReimNotAllow,
    
    //Confirmation Status
    custom_without: customWithout,
    custom_may_add: customMayAdd,
    custom_add: customAdd,


    //Charges ( Only if add or may add)
    custom_applicant: customApplicant,
    custom_beneficiary: customBeneficiary,

    
    //Bank charges inside Nepal
    custom_appli: customAppli,
    custom_bene: customBene,

    //Outside Nepal
    custom_app: customApp,
    custom_ben: customBen,
    custom_othr: customOthr,

    //Description, Specification and Quantity of Goods and Services
    custom_desc: customDesc,
    custom_as_per_invoice_number: customAsPerInvoiceNumber,
    custom_hs_code: customHsCode,
    custom_dated: customDated,
    custom_selected_code: customSelectedCode,
    custom__master_goods: customMasterGoods,
    custom_quantity: customQuantity,
    custom_cd: customCd,
    custom_rate: customRate,


    //custom Authorized To Debit Our Account,
    // custom_account_no: customAccountNo,
    // custom_documents_required: customDocumentsRequired,
    // custom_document_name: customDocumentName,
    // custom_original: customOriginal,
    // custom_cerorigin_no_of_copies: customCeroriginNoOfCopies,
    // custom_onboarding: customOnboarding,
    // custom_pl_copies: customPlCopies,
    // custom_policies_percentage: customPoliciesPercentage,
    // custom_no_of_copies: customNoOfCopies,
    // custom_origin: customOrigin,
    // custom_copies__fullset: customCopiesFullset,
    // custom_covering_upto_destination: customCoveringUptoDestination,
    // custom_add_data: customAddData,
    // custom_description: customDescription,


    //Custom Documents
    custom_perinv: customPerinv,
    custom_bibini: customBibini,

    //Custom Advising Bank Details
    custom_advisingbank: customAdvisingBank,
  }

      // const lcFormData = {
    //   //Nature of LC
    //   custom_nature_of_lc: customNatureOfLc,

    //   //CIF Section
    //   cif_id: cifId,

    //   //Applicant Details
    //   applicant_name: applicantName,
    //   postal_code: postalCode,
    //   exim_code: eximCode,
    //   account_number: accountNumber,
    //   phone: setPhone,
    //   pan_no: panNo,
    //   applicant_address: applicantAddress,
    //   applicant_email: applicantEmail,
    //   channel: setChannel,

    //   //Beneficiary Details
    //   custom_beneficiary_name: customBeneficiaryName,
    //   custom_city: customCity,
    //   custom_email: customEmail,
    //   custom_acc_number: customAccNumber,
    //   custom_pan_card: customPanCard,
    //   custom_country: customCountry,
    //   custom_street: customStreet,
    //   custom_mobile_code: customMobileCode,
    //   custom_swift_code: customSwiftCode,
    //   custom_province: customProvince,
    //   custom_postal: customPostal,
    //   custom_phone_no: customPhoneNo,
    //   custom_bank_name: customBankName,

    //   //Mode of Transmission
    //   custom_by_tele_transmission: customByTeleTransmission,

    //   //Currency and Amount
    //   custom_currency: customCurrency,
    //   custom_amount: customAmount,

    //   //Tolerance
    //   custom_type: customType,
    //   custom_percentage: customPercentage,

    //   //Incortem
    //   custom_incoterm: customIncoterm,
    //   custom_types: customTypes,
    //   custom_delivery_terms: customDeliveryTerms,
    //   custom_named_place: customNamedPlace,

    //   //Tenue/Payment Terms
    //   custom_tenure__payment_terms: customTenurePaymentTerms,
    //   custom_sight: customSight,
    //   custom_usance: customUsance,
    //   custom_mixed_payment: customMixedPayment,
    //   custom_differed_payment: customDifferedPayment,
    //   custom_payment_details: customPaymentDetails,
    //   custom_credit_available___negotiating_bank: customCreditAvailableNegotiatingBank,
    //   custom_negotiating_bank: customNegotiatingBank,
    //   custom_partia_shipment: customPartiaShipment,
    //   custom_allowed: customAllowed,
    //   custom_not_allowed: customNotAllowed,
    //   custom_port_of_loading: customPortOfLoading,
    //   custom_airport_of_departure: customAirportOfDeparture,
    //   custom_place_of_final_destination: customPlaceOfFinalDestination,
    //   custom_place_of_delivery: customPlaceOfDelivery,
    //   custom_s: customS,
    //   custom_transshipment: customTransshipment,
    //   custom_allow: customAllow,
    //   custom_now_allow: customNowAllow,
    //   custom_by: customBy,
    //   custom_shipment_from: customShipmentFrom,
    //   custom_ship: customShip,
    //   custom_port_of_discharge: customPortOfDischarge,
    //   custom_airport_of_destination: customAirportOfDestination,
    //   custom_custome_entry_point_in_nepal: customCustomeEntryPointInNepal,
    //   custom_custom_entry: customCustomEntry,
    //   custom_if_other_specific: customIfOtherSpecific,
    //   custom_expiry__shipment_details: customExpiryShipmentDetails,
    //   custom_latest_date_of_shipment: customLatestDateOfShipment,
    //   custom_tt_reimbursement: customTtReimbursement,
    //   custom_reim_allow: customReimAllow,
    //   custom_reim_not_allow: customReimNotAllow,
    //   custom_exipry_date: customExipryDate,
    //   custom_confirmation_status: customConfirmationStatus,
    //   custom_without: customWithout,
    //   custom_may_add: customMayAdd,
    //   custom_add: customAdd,
    //   custom_charges__only_if_add_or_may_add: customChargesOnlyIfAddOrMayAdd,
    //   custom_applicant: customApplicant,
    //   custom_beneficiary: customBeneficiary,
    //   custom_document_presentation_period: customDocumentPresentationPeriod,
    //   custom_bank_charges: customBankCharges,
    //   custom_inside_nepal: customInsideNepal,
    //   custom_appli: customAppli,
    //   custom_bene: customBene,
    //   custom_outside_nepal: customOutsideNepal,
    //   custom_app: customApp,
    //   custom_ben: customBen,
    //   custom_othr: customOthr,
    //   custom_place_of_expiry: customPlaceOfExpiry,
    //   custom_description_specification_and_quantity: customDescriptionSpecificationAndQuantity,
    //   custom_desc: customDesc,
    //   custom_as_per_invoice_number: customAsPerInvoiceNumber,
    //   custom_hs_code: customHsCode,
    //   custom_dated: customDated,
    //   custom_selected_code: customSelectedCode,
    //   custom__master_goods: customMasterGoods,
    //   custom_quantity: customQuantity,
    //   custom_cd: customCd,
    //   custom_rate: customRate,
    //   custom_authorized_to_debit_our_account: customAuthorizedToDebitOurAccount,
    //   custom_account_no: customAccountNo,
    //   custom_documents_required: customDocumentsRequired,
    //   custom_document_name: customDocumentName,
    //   custom_original: customOriginal,
    //   custom_cerorigin_no_of_copies: customCeroriginNoOfCopies,
    //   custom_onboarding: customOnboarding,
    //   custom_pl_copies: customPlCopies,
    //   custom_policies_percentage: customPoliciesPercentage,
    //   custom_no_of_copies: customNoOfCopies,
    //   custom_origin: customOrigin,
    //   custom_copies__fullset: customCopiesFullset,
    //   custom_covering_upto_destination: customCoveringUptoDestination,
    //   custom_add_data: customAddData,
    //   custom_description: customDescription,
    //   custom_documents: customDocuments,
    //   custom_perinv: customPerinv,
    //   custom_bibini: customBibini,
    //   custom_advising_bank_details: customAdvisingBankDetails,
    //   custom_advisingbank: customAdvisingBank,
    // }


    const lcFormdata = {
      //Nature of LC
      custom_nature_of_lc: customNatureOfLc,
  
      //CIF Section
      cif_id: cifId,
  
      //Applicant Details
      applicant_name: applicantName,
      postal_code: postalCode,
      exim_code: eximCode,
      account_number: accountNumber,
      phone: phone,
      pan_no: panNo,
      applicant_address: applicantAddress,
      applicant_email: applicantEmail,
      channel:channel,
  
      //Beneficiary Details
      custom_beneficiary_name: customBeneficiaryName,
      custom_city: customCity,
      custom_email: customEmail,
      custom_acc_number: customAccNumber,
      custom_pan_card: customPanCard,
      custom_country: customCountry,
      custom_street: customStreet,
      custom_mobile_code: customMobileCode,
      custom_swift_code: customSwiftCode,
      custom_province: customProvince,
      custom_postal: customPostal,
      custom_phone_no: customPhoneNo,
      custom_bank_name: customBankName,
  
      //Mode of Transmission
      custom_by_tele_transmission: customByTeleTransmission,
  
      //Currency and Amount
      custom_currency: customCurrency,
      custom_amount: customAmount,
  
      //Tolerance
      custom_type: customType,
      custom_percentage: customPercentage,
  
      //Incortem
      custom_incoterm: customIncoterm,
      custom_types: customTypes,
      custom_delivery_terms: customDeliveryTerms,
      custom_named_place: customNamedPlace,
  
      //Tenue/Payment Terms
      custom_sight: customSight,
      custom_usance: customUsance,
      custom_mixed_payment: customMixedPayment,
      custom_differed_payment: customDifferedPayment,
      custom_payment_details: customPaymentDetails,
  
      //Negotiating Bank
      custom_negotiating_bank: customNegotiatingBank,
  
      //Partial Shipment
      custom_allowed: customAllowed,
      custom_not_allowed: customNotAllowed,
  
      //Custom Port of Departure/Loading
      custom_airport_of_departure: customAirportOfDeparture,
     
      //Place of Final Destination
      custom_place_of_delivery: customPlaceOfDelivery,
      
      //Transshipment
      custom_allow: customAllow,
      custom_now_allow: customNowAllow,
  
  
      custom_by: customBy,
  
      //Shipment From
      custom_ship: customShip,
  
      //Port of Discharge / Airport of Destination
      custom_airport_of_destination: customAirportOfDestination,
  
      //Custome Entry Point In Nepal
      custom_custom_entry: customCustomEntry,
      custom_if_other_specific: customIfOtherSpecific,
  
  
      //Expiry / Shipment Details
      custom_latest_date_of_shipment: customLatestDateOfShipment,
      custom_exipry_date: customExipryDate,
      custom_document_presentation_period: customDocumentPresentationPeriod,
      custom_place_of_expiry: customPlaceOfExpiry,
  
  
      //TT Reimbursement
      custom_reim_allow: customReimAllow,
      custom_reim_not_allow: customReimNotAllow,
      
      //Confirmation Status
      custom_without: customWithout,
      custom_may_add: customMayAdd,
      custom_add: customAdd,
  
  
      //Charges ( Only if add or may add)
      custom_applicant: customApplicant,
      custom_beneficiary: customBeneficiary,
  
      
      //Bank charges inside Nepal
      custom_appli: customAppli,
      custom_bene: customBene,
  
      //Outside Nepal
      custom_app: customApp,
      custom_ben: customBen,
      custom_othr: customOthr,
  
      //Description, Specification and Quantity of Goods and Services
      custom_desc: customDesc,
      custom_as_per_invoice_number: customAsPerInvoiceNumber,
      custom_hs_code: customHsCode,
      custom_dated: customDated,
      custom_selected_code: customSelectedCode,
      custom__master_goods: customMasterGoods,
      custom_quantity: customQuantity,
      custom_cd: customCd,
      custom_rate: customRate,
  
  
      //custom Authorized To Debit Our Account,
      // custom_account_no: customAccountNo,
      // custom_documents_required: customDocumentsRequired,
      // custom_document_name: customDocumentName,
      // custom_original: customOriginal,
      // custom_cerorigin_no_of_copies: customCeroriginNoOfCopies,
      // custom_onboarding: customOnboarding,
      // custom_pl_copies: customPlCopies,
      // custom_policies_percentage: customPoliciesPercentage,
      // custom_no_of_copies: customNoOfCopies,
      // custom_origin: customOrigin,
      // custom_copies__fullset: customCopiesFullset,
      // custom_covering_upto_destination: customCoveringUptoDestination,
      // custom_add_data: customAddData,
      // custom_description: customDescription,
  
  
      //Custom Documents
      custom_perinv: customPerinv,
      custom_bibini: customBibini,
  
      //Custom Advising Bank Details
      custom_advisingbank: customAdvisingBank,
    }



      //Nature Of LC
  const [customNatureOfLc, setCustomNatureOfLc] = useState("");

  //CIF Section
  const [cifId, setCifId] = useState("");

  //Applicant Details
  const [applicantName, setApplicantName] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [eximCode, setEximCode] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [panNo, setPanNo] = useState("");
  const [applicantAddress, setApplicantAddress] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [channel, setChannel] = useState("");

  //Benificiary Details
  const [customBeneficiaryName, setCustomBeneficiaryName] = useState("");
  const [customCity, setCustomCity] = useState("");
  const [customEmail, setCustomEmail] = useState("");
  const [customAccNumber, setCustomAccNumber] = useState("");
  const [customPanCard, setCustomPanCard] = useState("");
  const [customCountry, setCustomCountry] = useState("");
  const [customStreet, setCustomStreet] = useState("");
  const [customMobileCode, setCustomMobileCode] = useState("");
  const [customSwiftCode, setCustomSwiftCode] = useState("");
  const [customProvince, setCustomProvince] = useState("");
  const [customPostal, setCustomPostal] = useState("");
  const [customPhoneNo, setCustomPhoneNo] = useState("");
  const [customBankName, setCustomBankName] = useState("");
  const [customSectionBreakWu0dl, setCustomSectionBreakWu0dl] = useState(false);
  const [customModeOfTransmission, setCustomModeOfTransmission] = useState("");
  const [customByTeleTransmission, setCustomByTeleTransmission] = useState(false);
  const [customCurrencyAndAmount, setCustomCurrencyAndAmount] = useState("");
  const [customCurrency, setCustomCurrency] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [customTolerance, setCustomTolerance] = useState("");
  const [customType,  setCustomType] = useState("");
  const [customPercentage, setCustomPercentage] = useState("");
  const [customIncoterm, setCustomIncoterm] = useState("");
  const [customTypes, setCustomTypes] = useState("");
  const [customDeliveryTerms, setCustomDeliveryTerms] = useState("");
  const [customNamedPlace, setCustomNamedPlace] = useState("");
  const [customTenurePaymentTerms, setCustomTenurePaymentTerms] = useState("");
  const [customSight, setCustomSight] = useState(false);
  const [customUsance, setCustomUsance] = useState(false);
  const [customMixedPayment, setCustomMixedPayment] = useState(false);
  const [customDifferedPayment, setCustomDifferedPayment] = useState(false);
  const [customPaymentDetails, setCustomPaymentDetails] = useState("");
  const [customCreditAvailableNegotiatingBank, setCustomCreditAvailableNegotiatingBank] = useState("");
  const [customNegotiatingBank, setCustomNegotiatingBank] = useState("");
  const [customPartiaShipment, setCustomPartiaShipment] = useState(false);
  const [customAllowed, setCustomAllowed] = useState(false);
  const [customNotAllowed, setCustomNotAllowed] = useState(false);
  const [customPortOfLoading, setCustomPortOfLoading] = useState("");
  const [customAirportOfDeparture, setCustomAirportOfDeparture] = useState("");
  const [customPlaceOfFinalDestination, setCustomPlaceOfFinalDestination] = useState("");
  const [customPlaceOfDelivery, setCustomPlaceOfDelivery] = useState("");
  const [customS, setCustomS] = useState("");
  const [customTransshipment, setCustomTransshipment] = useState(false);
  const [customAllow, setCustomAllow] = useState(false);
  const [customNowAllow, setCustomNowAllow] = useState(false);
  const [customBy, setCustomBy] = useState("");
  const [customShipmentFrom, setCustomShipmentFrom] = useState("");
  const [customShip, setCustomShip] = useState("");
  const [customPortOfDischarge, setCustomPortOfDischarge] = useState("");
  const [customAirportOfDestination, setCustomAirportOfDestination] = useState("");
  const [customCustomeEntryPointInNepal, setCustomCustomeEntryPointInNepal] = useState("");
  const [customCustomEntry, setCustomCustomEntry] = useState("");
  const [customIfOtherSpecific, setCustomIfOtherSpecific] = useState("");
  const [customExpiryShipmentDetails, setCustomExpiryShipmentDetails] = useState("");
  const [customLatestDateOfShipment, setCustomLatestDateOfShipment] = useState("");
  const [customTtReimbursement, setCustomTtReimbursement] = useState(false);
  const [customReimAllow, setCustomReimAllow] = useState(false);
  const [customReimNotAllow, setCustomReimNotAllow] = useState(false);
  const [customExipryDate, setCustomExipryDate] = useState("");
  const [customConfirmationStatus, setCustomConfirmationStatus] = useState("");
  const [customWithout, setCustomWithout] = useState(false);
  const [customMayAdd, setCustomMayAdd] = useState(false);
  const [customAdd, setCustomAdd] = useState(false);
  const [customChargesOnlyIfAddOrMayAdd, setCustomChargesOnlyIfAddOrMayAdd] = useState("");
  const [customApplicant, setCustomApplicant] = useState("");
  const [customBeneficiary, setCustomBeneficiary] = useState("");
  const [customDocumentPresentationPeriod, setCustomDocumentPresentationPeriod] = useState("");
  const [customBankCharges, setCustomBankCharges] = useState("");
  const [customInsideNepal, setCustomInsideNepal] = useState(false);
  const [customAppli, setCustomAppli] = useState("");
  const [customBene, setCustomBene] = useState("");
  const [customOutsideNepal, setCustomOutsideNepal] = useState(false);
  const [customApp, setCustomApp] = useState("");
  const [customBen, setCustomBen] = useState("");
  const [customOthr, setCustomOthr] = useState("");
  const [customPlaceOfExpiry, setCustomPlaceOfExpiry] = useState("");
  const [customDescriptionSpecificationAndQuantity, setCustomDescriptionSpecificationAndQuantity] = useState("");

  const [customAsPerInvoiceNumber, setCustomAsPerInvoiceNumber] = useState("");
  const [customHsCode, setCustomHsCode] = useState("");
  const [customDated, setCustomDated] = useState("");
  const [customSelectedCode, setCustomSelectedCode] = useState("");
  const [customMasterGoods, setCustomMasterGoods] = useState("");
  const [customQuantity, setCustomQuantity] = useState(0);
  const [customCd, setCustomCd] = useState("");
  const [customRate, setCustomRate] = useState(0);
  const [customAuthorizedToDebitOurAccount, setCustomAuthorizedToDebitOurAccount] = useState(false);
  const [customAccountNo, setCustomAccountNo] = useState("");
  const [customDocumentsRequired, setCustomDocumentsRequired] = useState("");
  const [customDocumentName, setCustomDocumentName] = useState("");
  const [customOriginal, setCustomOriginal] = useState(0);
  const [customCeroriginNoOfCopies, setCustomCeroriginNoOfCopies] = useState(0);
  const [customOnboarding, setCustomOnboarding] = useState(false);
  const [customPlCopies, setCustomPlCopies] = useState(0);
  const [customPoliciesPercentage, setCustomPoliciesPercentage] = useState(0);
  const [customNoOfCopies, setCustomNoOfCopies] = useState(0);
  const [customOrigin, setCustomOrigin] = useState("");
  const [customCopiesFullset, setCustomCopiesFullset] = useState(false);
  const [customCoveringUptoDestination, setCustomCoveringUptoDestination] = useState(false);
  const [customAddData, setCustomAddData] = useState("");
  const [customDescription, setCustomDescription] = useState("");
  const [customDocuments, setCustomDocuments] = useState("");
  const [customPerinv, setCustomPerinv] = useState("");
  const [customBibini, setCustomBibini] = useState("");
  const [customAdvisingBankDetails, setCustomAdvisingBankDetails] = useState("");
  const [customAdvisingBank, setCustomAdvisingBank] = useState("");



  const [lcFormData, setLcFormData] = useState({
    // Nature of LC
    custom_nature_of_lc: '', // Default as empty string
      
    // CIF Section
    cif_id: '', // Default as empty string

    // Applicant Details
    applicant_name: '', // Default as empty string
    postal_code: '', // Default as empty string
    exim_code: '', // Default as empty string
    account_number: '', // Default as empty string
    phone: '', // Default as empty string
    pan_no: '', // Default as empty string
    applicant_address: '', // Default as empty string
    applicant_email: '', // Default as empty string
    channel: '', // Default as empty string

    // Beneficiary Details
    custom_beneficiary_name: '', // Default as empty string
    custom_city: '', // Default as empty string
    custom_email: '', // Default as empty string
    custom_acc_number: '', // Default as empty string
    custom_pan_card: '', // Default as empty string
    custom_country: '', // Default as empty string
    custom_street: '', // Default as empty string
    custom_mobile_code: '', // Default as empty string
    custom_swift_code: '', // Default as empty string
    custom_province: '', // Default as empty string
    custom_postal: '', // Default as empty string
    custom_phone_no: '', // Default as empty string
    custom_bank_name: '', // Default as empty string

    // Mode of Transmission
    custom_by_tele_transmission: false, // Default as false

    // Currency and Amount
    custom_currency: '', // Default as empty string
    custom_amount: 0, // Default as 0

    // Tolerance
    custom_type: '', // Default as empty string
    custom_percentage: 0, // Default as 0

    // Incoterm
    custom_incoterm: '', // Default as empty string
    custom_types: '', // Default as empty string
    custom_delivery_terms: '', // Default as empty string
    custom_named_place: '', // Default as empty string

    // Tenue/Payment Terms
    custom_sight: false, // Default as false
    custom_usance: false, // Default as false
    custom_mixed_payment: false, // Default as false
    custom_differed_payment: false, // Default as false
    custom_payment_details: '', // Default as empty string

    // Negotiating Bank
    custom_negotiating_bank: '', // Default as empty string

    // Partial Shipment
    custom_allowed: false, // Default as false
    custom_not_allowed: false, // Default as false

    // Custom Port of Departure/Loading
    custom_airport_of_departure: '', // Default as empty string

    // Place of Final Destination
    custom_place_of_delivery: '', // Default as empty string

    // Transshipment
    custom_allow: false, // Default as false
    custom_now_allow: false, // Default as false

    custom_by: '', // Default as empty string

    // Shipment From
    custom_ship: '', // Default as empty string

    // Port of Discharge / Airport of Destination
    custom_airport_of_destination: '', // Default as empty string

    // Custom Entry Point In Nepal
    custom_custom_entry: '', // Default as empty string
    custom_if_other_specific: '', // Default as empty string

    // Expiry / Shipment Details
    custom_latest_date_of_shipment: '', // Default as empty string
    custom_exipry_date: '', // Default as empty string
    custom_document_presentation_period: '', // Default as empty string
    custom_place_of_expiry: '', // Default as empty string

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
    custom_as_per_invoice_number: '', // Default as empty string
    custom_hs_code: '', // Default as empty string
    custom_dated: '', // Default as empty string
    custom_selected_code: '', // Default as empty string
    custom__master_goods: '', // Default as empty string
    custom_quantity: 0, // Default as 0
    custom_cd: '', // Default as empty string
    custom_rate: 0, // Default as 0

    // Custom Authorized To Debit Our Account
    custom_account_no: '', // Default as empty string

    // Document Required
    custom_desc: customDesc,

    // Custom Documents
    custom_perinv: false, // Default as false
    custom_bibini: false, // Default as false

    // Custom Advising Bank Details
    custom_advisingbank: '' // Default as empty string
  })