import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Discount() {
    const [price, setPrice] = useState("");
    const [discount, setDiscount] = useState("");
    const [result, setResult] = useState({
        discountedPrice: 0,
        amountSaved: 0,
        priceDifference: 0,
    });

    const handleCalculate = () => {
        if (!price || !discount) {
            alert("Please enter both price and discount!");
            return;
        }

        const discountedPrice = price - (price * discount) / 100;
        const amountSaved = (price * discount) / 100;
        const priceDifference = price - discountedPrice;

        setResult({ discountedPrice, amountSaved, priceDifference });
    };

    const handleReset = () => {
        setPrice("");
        setDiscount("");
        setResult({ discountedPrice: 0, amountSaved: 0, priceDifference: 0 });
    };

    return (
        <div
            className="d-flex align-items-center justify-content-center min-vh-100"
            style={{
                background:
                    "linear-gradient(135deg, rgba(102,166,255,0.6), rgba(111, 207, 213, 0.6)), url('https://i.pinimg.com/originals/fc/d8/38/fcd83831ff2c7cc5f80c9f1d92c5d09a.gif') no-repeat center center/cover",
            }}
        >
            <div
                className="card shadow-lg border-0 p-5 text-center"
                style={{
                    width: "95%",
                    maxWidth: "950px",
                    background: "rgba(255,255,255,0.15)",

                    backdropFilter: "blur(15px)",
                    WebkitBackdropFilter: "blur(15px)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                    color: "#fff",
                }}
            >
                <h2 className="fw-bold mb-4 text-light "><i className="shadow-lg">Discount Calculator</i></h2>

                <div className="row align-items-center">
                    {/* Left Column - Inputs */}
                    <div className="col-md-4 mb-4">
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Enter Price</label>
                            <input
                                type="text"
                                className="form-control form-control-lg rounded-4 bg-transparent text-white border-light shadow-lg"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">Discount (%)</label>
                            <input
                                type="text"
                                className="form-control form-control-lg rounded-4 bg-transparent text-white border-light shadow-lg"
                                value={discount}
                                onChange={(e) => setDiscount(e.target.value)}
                                
                            />
                        </div>

                        <div className="d-flex gap-3 mt-4">
                            <button
                                className="btn btn-primary flex-fill rounded-pill fw-bold"
                                onClick={handleCalculate}
                            >
                                Calculate
                            </button>
                            <button
                                className="btn btn-outline-light flex-fill rounded-pill fw-bold"
                                onClick={handleReset}
                            >
                                Reset
                            </button>
                        </div>
                    </div>

                    {/* Center Column - Animated GIF */}
                    <div className="col-md-4 d-flex justify-content-center">
                        <img
                            src="https://i.pinimg.com/originals/50/da/8c/50da8c44ba216bd8d5c20992bc8ce939.gif"
                            alt="Discount animation"
                            style={{
                                width: "200px",
                                height: "200px",
                                borderRadius: "50%",
                                objectFit: "cover",
                                boxShadow: "0 0 25px rgba(255,255,255,0.4)",
                            }}
                        />
                    </div>

                    {/* Right Column - Results */}
                    <div className="col-md-4 text-start">
                        <h5 className="fw-bold mb-2 text-info">
                            New Price: ₹{result.discountedPrice.toFixed(2)}
                        </h5>
                        <h5 className="fw-bold mb-2 text-success">
                            You Saved: ₹{result.amountSaved.toFixed(2)}
                        </h5>
                        <h5 className="fw-bold mb-2 text-danger">
                            Price Difference: ₹{result.priceDifference.toFixed(2)}
                        </h5>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Discount;
