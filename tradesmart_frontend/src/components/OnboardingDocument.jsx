import React, { useState } from 'react'

const OnboardingDocument = () => {
    const [uploadedFile, setUploadedFile] = useState({
        identityProof: null,
        addressProof: null,
        employeeProof: null,
        educationproof: null
    })

    const handleDataChange = (e) => {
        const { name, value, checked, type, files } = e.target;
        setUploadedFile((prevState) => ({
            ...prevState,
            [name]: type === "file" ? files[0] : value,
        }));
    };


    // useEffect(() => {
    //     handleChildData(uploadedFile);
    // }, [uploadedFile])

    return (
        <>
            <div className="form-section">
                <h3 className="form-section-title">Document Required</h3>

                {/* document */}
                <div className="form-section-content-container">
                    <div className="form-section-content">
                        <label htmlFor="identity proof" className="form-label">
                            Identity Proof
                        </label>
                        <input
                            id="identityProof"
                            type="file"
                            name="identityProof"
                            files={uploadedFile.identityProof}
                            onChange={handleDataChange}
                        // files={uploadedFile.identityProof}
                        />

                    </div>
                    <div className="form-section-content">

                        <label htmlFor="addressproof" className="form-label">
                            Company Registration
                        </label>
                        <input
                            id="companyRegistration"
                            type="file"
                            name="companyRegistration"
                            onChange={handleDataChange}
                        // files={uploadedFile.addressProof}
                        />
                    </div>
                </div>
                <div className="form-section-content-container">
                    <div className="form-section-content">
                        <label htmlFor="employee Proof" className="form-label">
                            Financial Statement
                        </label>
                        <input
                            id="financialstatement"
                            type="file"
                            name="financialstatement"
                            // files={uploadedFile.employeeProof}
                            onChange={handleDataChange}
                        />
                    </div>
                    <div className="form-section-content">
                        <label htmlFor="addressproof" className="form-label">
                            Building Completion Certificate
                        </label>
                        <input
                            id="buildingcompletioncertificate"
                            type="file"
                            name="buildingcompletioncertificate"
                            // files={uploadedFile.educationproof}
                            onChange={handleDataChange}
                        />
                    </div>
                </div>
            </div >
        </>
    )
}

export default OnboardingDocument
