import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

export const SendMoney = () => {
    const [searchParams] = useSearchParams();
    const id = searchParams.get("id");
    const name = searchParams.get("name");

    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const handleTransfer = async () => {
        setError(null);
        setSuccess(null);

        const numericAmount = Number(amount);
        if (!numericAmount || numericAmount <= 0) {
            setError("Please enter a valid amount greater than 0.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(
                "http://localhost:3000/api/v1/account/transfer",
                {
                    to: id,
                    amount: numericAmount
                },
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            );
            setSuccess("Transfer successful!");
        } catch (err) {
            if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError("Something went wrong.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center h-screen bg-gray-100">
            <div className="h-full flex flex-col justify-center">
                <div className="border max-w-md p-6 w-96 bg-white shadow-lg rounded-lg">
                    <h2 className="text-3xl font-bold text-center mb-6">Send Money</h2>

                    <div className="flex items-center space-x-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                            <span className="text-2xl text-white">
                                {name ? name[0].toUpperCase() : "?"}
                            </span>
                        </div>
                        <h3 className="text-2xl font-semibold">{name || "Unknown User"}</h3>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="amount" className="text-sm font-medium block mb-2">
                            Amount (in Rs)
                        </label>
                        <input
                            id="amount"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md"
                            placeholder="Enter amount"
                        />
                    </div>

                    {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
                    {success && <div className="text-green-600 text-sm mb-2">{success}</div>}

                    <button
                        onClick={handleTransfer}
                        disabled={loading}
                        className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition disabled:opacity-50"
                    >
                        {loading ? "Transferring..." : "Initiate Transfer"}
                    </button>
                </div>
            </div>
        </div>
    );
};
