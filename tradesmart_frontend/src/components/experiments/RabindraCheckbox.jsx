const uploadBankGuaranteFilesToFrappe = async (files) => {
    if (files.length === 0) {
        console.error("No files to upload!");
        return [];
    }
    const uploadedFileURLs = [];
    for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("is_private", 0);

        const response = await fetch(`http://192.168.10.3/api/method/upload_file?nocache=${new Date().getTime()}`, {
            method: "POST",
            headers: {
                Authorization: "Bearer f8f1e1014a48b81:80cdf3e4ce12e94",
            },
            body: formData,
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`File upload failed: ${errorData.message}`);
        }
        const result = await response.json();
        uploadedFileURLs.push(result.message.file_url); // Collect file URLs
    }

    return uploadedFileURLs;
};


const handleSubmit = async (e) => {
    e.preventDefault();

    try {

        // Step 1: Upload files if any
        let fileURLs = [];
        let enclosedFileURLs = [];

        // Step 1: Upload single file (custom_chose_files_related)
        if (bankGuaranteeData.custom_chose_files_related) {
            try {
                fileURLs = await uploadBankGuaranteFilesToFrappe([bankGuaranteeData.custom_chose_files_related]);
            } catch (fileError) {
                console.error("Error uploading chose files:", fileError);
            }
        }

        // Step 2: Upload multiple files (custom_other_enclosed_documents)
        if (bankGuaranteeData.custom_other_enclosed_docuemnts.length > 0) {
            try {
                enclosedFileURLs = await uploadBankGuaranteFilesToFrappe(bankGuaranteeData.custom_other_enclosed_docuemnts);
            } catch (fileError) {
                console.error("Error uploading other documents:", fileError);
            }
        }

        // Step 2: Submit the main form data

        const response = await fetch("http://192.168.10.3/api/resource/Bank Guarantee", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `f8f1e1014a48b81:80cdf3e4ce12e94`, // Add prefix if needed
                credentials: 'omit',
            },
            body: JSON.stringify({
                ...bankGuaranteeData,
                custom_chose_files_related: fileURLs, // Single file or multiple file URLs
                custom_other_enclosed_documents: enclosedFileURLs, // You can handle the other field similarly if needed
            }),
        });

        if (!response.ok) {
            const errorText = await response.text(); // Get the response text for debugging
            throw new Error(`Failed to submit the data: ${response.status} ${errorText}`);
        }

        const data = await response.json();
        console.log("Bank Guarantee created:", data);

        navigate("/onlinelc/tradesmart/bank-guarantee", { replace: true });
        console.log(data)
    } catch (error) {
        console.error("Error submitting form:", error);
        setBankGuaranteeData(error.message);
    }
}; 