import React, { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";

const AIFileUpload = ({ onFileUpload }) => {
  //Experimetn

  const [uploadedFile, setUploadedFile] = useState(null);
  const [aiToJson, setAiToJson] = useState({});
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(false); // For loading animation
  const [promptMessage, setPromptMessage] = useState(null); // For prompt message

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
  
    if (!file) return;
  
    // Check file MIME type and extension
    const validMimeTypes = ['application/pdf', 'image/jpeg', 'image/png'];
    if (!validMimeTypes.includes(file.type)) {
      setError('Invalid file type. Please upload a valid file.');
      return;
    }
  
    setUploadedFile(file);
    if (onFileUpload) onFileUpload(file);
  }, [onFileUpload]);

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
        const data = await response.json(); // Parse the response as JSON
        setToken(data); // Set the token with the parsed response
        console.log(data); // Log the parsed response
      } catch (error) {
        console.error("Error fetching token:", error);
      }
    };

    if (uploadedFile) {
      // Fetch the token only if uploadedFile has a value
      fetchToken();
    }
  }, [uploadedFile]); // Empty dependency array means this effect runs once, like componentDidMount

  // Submitting the data to the AI API
  // const handleAiDocumentSubmit = async (event) => {
  //   event.preventDefault();

  //   if (!file) {
  //     setError("Please upload a document.");
  //     return;
  //   }

  //   try {
  //     const apiUrl = `http://192.168.10.58:8000/auto-populate?token=${token.access_token}`;

  //     const formData = new FormData();
  //     formData.append("files", uploadedFile);

  //     const getResponse = await fetch(apiUrl, {
  //       method: "POST",
  //       body: formData,
  //     });

  //     if (!getResponse.ok) {
  //       throw new Error("Failed to upload file. Status: " + getResponse.status);
  //     }

  //     const responseData = await getResponse.json();
  //     // console.log(responseData)
  //     onFileUpload(responseData);

  //     // Update the form data with the received JSON response
  //     console.log("File uploaded successfully:", responseData);
  //   } catch (err) {
  //     console.error("Error while uploading the file:", err.message);
  //     setError("Something went wrong while processing the file.");
  //   }
  // };

  const handleAiDocumentSubmit = async (event) => {
    event.preventDefault();

    if (!file) {
      setError("Please upload a document.");
      return;
    }

    setIsLoading(true); // Start loading animation
    setPromptMessage(null);

    try {
      const apiUrl = `http://192.168.10.58:8000/auto-populate?token=${token.access_token}`;
      const formData = new FormData();
      formData.append("files", uploadedFile);

      const getResponse = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });

      if (!getResponse.ok) {
        throw new Error("Failed to upload file. Status: " + getResponse.status);
      }

      const responseData = await getResponse.json();
      onFileUpload(responseData);

      // Show prompt message on successful response
      setPromptMessage(
        "AI has successfully filled the form based on your Document. Please review and fill the missing fields."
      );
      console.log("File uploaded successfully:", responseData);
    } catch (err) {
      console.error("Error while uploading the file:", err.message);
      setError("Something went wrong while processing the file.");
    } finally {
      setIsLoading(false); // Stop loading animation
    }
  };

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
          onClick={handleAiDocumentSubmit}
          className="form-button submit-button"
          style={{ padding: "8px 16px", cursor: "pointer" }}
        >
          Submit
        </button>
      </div>
    );
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    // accept: ".pdf,.doc,.docx,.jpg,.png,.xlsx", // Restrict file types if needed
    accept: {
      'application/pdf': ['.pdf'],  // Example: Accepting only PDFs
      'image/*': ['.jpeg', '.jpg', '.png'],  // Example: Accepting images
      // Add more valid MIME types and extensions as needed
    },
    maxFiles: 1,
  });

  return (
    <div className="flex flex-col items-center justify-between p-4 w-[100%] h-[300px] rounded-xl shadow-lg bg-[#f9fafb] gap-2">
      <h3>Fill Up the Form with AI</h3>
      {!isLoading && !promptMessage && (
        <div
          {...getRootProps()}
          className={`header w-full flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-4 ${
            isDragActive ? "border-blue-500" : "border-royalblue"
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

      {!isLoading && promptMessage && (
        <div
          {...getRootProps()}
          className={`header w-full h-[30%] flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-4 ${
            isDragActive ? "border-blue-500" : "border-royalblue"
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

      {isLoading && (
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
          <p className="mt-4 text-lg text-gray-700 font-medium text-center">
            Processing your document. Please wait...
          </p>
        </div>
      )}

      {promptMessage && (
        <div className="flex flex-col items-center bg-green-100 p-3 rounded-md shadow-md">
          <p className="text-green-700 font-semibold text-center">
            AI has successfully filled the form based on your Document. Please
            review and fill the missing fields.
          </p>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center bg-red-100 p-3 rounded-md shadow-md">
          <p className="text-red-700 font-semibold text-center">{error}</p>
        </div>
      )}

      <input id="file" type="file" files={uploadedFile} className="hidden" />
      {renderFileDetails()}
    </div>
  );
};

export default AIFileUpload;
