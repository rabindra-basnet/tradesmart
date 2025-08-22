import React, { useCallback, useEffect, useState, useTransition } from "react";
import { useDropzone } from "react-dropzone";

const TokenGenerator = ({ onFileUpload }) => {
    //Experimetn
    const [isLoading, setIsLoading] = useState(false);
    const [isPending, startTransition] = useTransition();
    const [uploadedFile, setUploadedFile] = useState(null);
    const [aiToJson, setAiToJson] = useState({})
    const [error, setError] = useState(null);
    const [token, setToken] = useState(null);

    const onDrop = useCallback(
        (acceptedFiles) => {
            const file = acceptedFiles[0];
            setUploadedFile(file);
            if (onFileUpload) onFileUpload(file);
        },
        [onFileUpload]
    );

    useEffect(() => {
        const fetchToken = async () => {
            try {
                const url = "http://192.168.10.58:8000/generate_token";
                const options = {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: new URLSearchParams({
                        username: "testuser",
                        password: "admin",
                    }).toString(),
                };

                const response = await fetch(url, options);
                const data = await response.json();
                setToken(data);
                // console.log(data); 
            } catch (error) {
                console.error("Error fetching token:", error);
            }
        };

        fetchToken();
    }, []);

    // Submitting the data to the AI API
    const handleAiDocumentSubmit = async (event) => {
        event.preventDefault();

        if (!file) {
            setError("Please upload a document.");
            return;
        }
        startTransition(() => {
            const uploadFile = async () => {
                try {
                    const apiUrl = `http://192.168.10.58:8000/auto-populate?token=${token?.access_token}`;

                    if (!uploadedFile) {
                        setError("No file uploaded. Please select a file.");
                        return;
                    }

                    const formData = new FormData();
                    formData.append("files", uploadedFile);

                    const getResponse = await fetch(apiUrl, {
                        method: "POST",
                        body: formData,
                    });

                    if (!getResponse.ok) {
                        throw new Error(`Failed to upload file. Status: ${getResponse.status}`);
                    }

                    const responseData = await getResponse.json();

                    // Set the response in the appropriate state
                    // onFileUpload(responseData);
                    setAiToJson(responseData)
                    console.log("File uploaded successfully:", responseData);
                } catch (err) {
                    console.error("Error while uploading the file:", err.message);
                    setError("Something went wrong while processing the file.");
                }
            };

            uploadFile(); // Call the async function inside startTransition
        });
    }



    const renderFileDetails = () => {
        if (!uploadedFile) {
            return (
                <label className="footer bg-blue-100 w-full h-10 p-2 rounded-xl cursor-pointer flex items-center justify-end text-black">
                    <svg
                        className="h-8 fill-blue-500 bg-gray-200 rounded-full p-1 shadow-lg"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 32 32"
                    >
                        <path d="M15.331 6H8.5v20h15V14.154h-8.169z"></path>
                        <path d="M18.153 6h-.009v5.342H23.5v-.002z"></path>
                    </svg>
                    <p className="flex-1 text-center">Not selected file</p>
                    <svg
                        className="h-6"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <path
                            d="M5.16565 10.1534C5.07629 8.99181 5.99473 8 7.15975 8H16.8402C18.0053 8 18.9237 8.9918 18.8344 10.1534L18.142 19.1534C18.0619 20.1954 17.193 21 16.1479 21H7.85206C6.80699 21 5.93811 20.1954 5.85795 19.1534L5.16565 10.1534Z"
                            stroke="#000000"
                            strokeWidth="2"
                        ></path>
                        <path
                            d="M19.5 5H4.5"
                            stroke="#000000"
                            strokeWidth="2"
                            strokeLinecap="round"
                        ></path>
                        <path
                            d="M10 3C10 2.44772 10.4477 2 11 2H13C13.5523 2 14 2.44772 14 3V5H10V3Z"
                            stroke="#000000"
                            strokeWidth="2"
                        ></path>
                    </svg>
                </label>
            );
        }
        return (
            <div className="w-full flex gap-5">
                <label className="bg-blue-100 w-full h-10 p-2 rounded-xl cursor-pointer flex items-center align-middle justify-between text-black">
                    <svg
                        className="h-8 fill-blue-500 bg-gray-200 rounded-full p-1 shadow-lg"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 32 32"
                    >
                        <path d="M15.331 6H8.5v20h15V14.154h-8.169z"></path>
                        <path d="M18.153 6h-.009v5.342H23.5v-.002z"></path>
                    </svg>

                    <label className="form-label bg-transparent mb-0">
                        File Name:&nbsp; {uploadedFile.name} &nbsp;&nbsp;
                        {(uploadedFile.size / 1024).toFixed(2)} KB
                    </label>
                    <svg
                        className="h-6"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <path
                            d="M5.16565 10.1534C5.07629 8.99181 5.99473 8 7.15975 8H16.8402C18.0053 8 18.9237 8.9918 18.8344 10.1534L18.142 19.1534C18.0619 20.1954 17.193 21 16.1479 21H7.85206C6.80699 21 5.93811 20.1954 5.85795 19.1534L5.16565 10.1534Z"
                            stroke="#000000"
                            strokeWidth="2"
                        ></path>
                        <path
                            d="M19.5 5H4.5"
                            stroke="#000000"
                            strokeWidth="2"
                            strokeLinecap="round"
                        ></path>
                        <path
                            d="M10 3C10 2.44772 10.4477 2 11 2H13C13.5523 2 14 2.44772 14 3V5H10V3Z"
                            stroke="#000000"
                            strokeWidth="2"
                        ></path>
                    </svg>
                </label>
                <button
                    disabled={isPending}
                    onClick={handleAiDocumentSubmit}
                    className="form-button submit-button"
                    style={{ padding: "8px 16px", cursor: "pointer" }}
                >
                    {isPending ? "Submiting.." : "Submited"}
                </button>
            </div>
        );
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: ".pdf,.doc,.docx,.jpg,.png,.xlsx", // Restrict file types if needed
        maxFiles: 1,
    });

    return (
        <>
            <div className="flex flex-col items-center justify-between p-4 w-[100%] h-[300px] rounded-xl shadow-lg bg-[#f9fafb] gap-2">
                <h3>Fill Up the Form with AI</h3>
                {isLoading && (
                    <div
                        {...getRootProps()}
                        className={`header w-full flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-4 ${isDragActive ? "border-blue-500" : "border-royalblue"
                            }`}
                    >
                        <input {...getInputProps()} />
                        <svg
                            className="h-24 w-24"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <path
                                d="M7 10V9C7 6.23858 9.23858 4 12 4C14.7614 4 17 6.23858 17 9V10C19.2091 10 21 11.7909 21 14C21 15.4806 20.1956 16.8084 19 17.5M7 10C4.79086 10 3 11.7909 3 14C3 15.4806 3.8044 16.8084 5 17.5M7 10C7.43285 10 7.84965 10.0688 8.24006 10.1959M12 12V21M12 12L15 15M12 12L9 15"
                                stroke="#000000"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <p className="text-center text-black">Browse File to upload!</p>
                    </div>
                )}

                <input id="file" type="file" files={uploadedFile} className="hidden" />
                {renderFileDetails()}
            </div>
            {
                isLoading ? (
                    // Show the loading screen while processing
                    <div className="loading-screen flex items-center justify-center fixed top-0 left-0 w-full h-full bg-gray-800 bg-opacity-50 z-50">
                        <div className="loading-content flex flex-col items-center">
                            <svg
                                className="animate-spin h-10 w-10 text-white mb-4"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C6.477 0 2 4.477 2 10h2zm2 5.291A7.963 7.963 0 014 12H2c0 2.042.746 3.89 2 5.291z"
                                ></path>
                            </svg>
                            <p className="text-white text-lg">Processing your request...</p>
                        </div>
                    </div>
                ) : (
                    // Show the AI Response after loading
                    Object.keys(aiToJson).length > 0 && (
                        <div className="mt-4 w-full bg-white p-4 rounded-xl shadow-md">
                            <h4 className="text-lg font-bold text-gray-800 mb-2">AI Response:</h4>
                            <pre className="text-xs text-black bg-gray-100 p-2 rounded overflow-auto max-h-[150px]">
                                {JSON.stringify(aiToJson, null, 2)}
                            </pre>
                        </div>
                    )
                )
            }
        </>
    );

};

export default TokenGenerator;
