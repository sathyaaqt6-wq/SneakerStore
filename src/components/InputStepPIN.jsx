import React, { useState } from "react";

const InputStepPIN = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [pin, setPin] = useState(["", "", "", ""]);

  const handleSendEmail = () => {
    if (email.trim() !== "") {
      setStep(2);
    } else {
      alert("Please enter your email");
    }
  };

  const handlePinChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    // Auto focus next input
    if (value && index < 3) {
      document.getElementById(`pin-${index + 1}`).focus();
    }
  };

  const handleVerify = () => {
    const code = pin.join("");
    if (code.length === 4) {
      alert("PIN Verified: " + code);
    } else {
      alert("Enter full PIN");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-black mb-6">
          Forgot Password
        </h2>

        {/* STEP 1: EMAIL */}
        {step === 1 && (
          <div>
            <p className="text-gray-600 text-sm mb-4 text-center">
              Enter your email to receive a verification PIN
            </p>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black mb-4"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              onClick={handleSendEmail}
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Send PIN
            </button>
          </div>
        )}

        {/* STEP 2: PIN */}
        {step === 2 && (
          <div>
            <p className="text-gray-600 text-sm mb-4 text-center">
              Enter the 4-digit PIN sent to your email
            </p>

            <div className="flex justify-center gap-3 mb-6">
              {pin.map((digit, index) => (
                <input
                  key={index}
                  id={`pin-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) =>
                    handlePinChange(e.target.value, index)
                  }
                  className="w-12 h-12 text-center border border-gray-300 rounded-lg text-xl focus:outline-none focus:ring-2 focus:ring-black"
                />
              ))}
            </div>

            <button
              onClick={handleVerify}
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition mb-3"
            >
              Verify PIN
            </button>

            <button
              onClick={() => setStep(1)}
              className="w-full text-sm text-gray-500 hover:underline"
            >
              Change Email
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default InputStepPIN;