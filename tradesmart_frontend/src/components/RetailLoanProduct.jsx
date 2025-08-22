import React, { useEffect, useState } from 'react'

const RetailLoanProduct = () => {
    const [error, setError] = useState(null);
    const [productData, setProductData] = useState(null)


    useEffect(() => {

        const handleFetchTable = async () => {

            const fetch_retail_table_data = `http://192.168.10.3/api/method/online_lc.api.fetch_retail_table_data`;

            const authorazationToken = import.meta.env.VITE_API_KEY;

            try {
                const response = await fetch(fetch_retail_table_data, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        // Cookie: `sid=bbc62a96cd456056cdfcbb683a99c8ce80dd2f30329cfa138518e82a; system_user=yes; full_name=Administrator; user_id=Administrator`,
                        Authorization: authorazationToken,
                    },
                    body: JSON.stringify({
                        limit: 50,
                    }),
                });

                if (!response.ok) {
                    throw new Error(`Error ${response.status}: ${response.statusText}`);
                }

                const data = await response.json();
                setProductData(data.message.data || []);
                console.log("Fetched data:", data);
            } catch (error) {
                console.error("Error fetching data:", error);
                setError(error.message);
            }

        }

        handleFetchTable();
    }, [])



    return (
        <>
            <div className="form-section">
                <div className="form-section-title">Loan Details</div>

                <div className="form-section-content-container">

                    <div className="form-section-content">
                        <label htmlFor="loan-type" className="form-label">
                            Loan Type
                        </label>
                        {productData.map((type, index) => (
                            <select
                                key={index} // Add a unique key for each item in the map
                                className="form-select" // Use "className" instead of "class"
                                name={`loanType-${index}`} // Assign a unique name to each select
                            >
                                <option value="">Select</option>
                                <option value="EXISTING">EXISTING</option>
                                <option value="NON-EXISTING">NON-EXISTING</option>
                            </select>
                        ))}
                    </div>

                </div>

            </div>
        </>

)
}

export default RetailLoanProduct
