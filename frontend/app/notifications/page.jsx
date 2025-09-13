"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function NotificationsPage() {
  const [subscribe, setSubscribe] = useState(null); // yes / no
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState("choice"); // choice → phone → options → confirm
  const [option, setOption] = useState(null); // custom / float-change
  const [customPrompt, setCustomPrompt] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const isValidPhone = () => {
    if (/^\d{10}$/.test(phone)) return true; // 10 digits only
    if (/^\+91\d{10}$/.test(phone)) return true; // +91 + 10 digits
    return false;
  };

  const handleConfirm = () => {
    setConfirmed(true);
  };

  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-8 space-y-6">
        {/* Title */}
        <h1 className="text-2xl font-bold text-blue-600 text-center">
          📲 Weekly Notifications
        </h1>

        {/* Step 1: Ask Yes/No */}
        {step === "choice" && (
          <>
            <p className="text-gray-600 text-center">
              Do you want to receive weekly updates via WhatsApp?
            </p>
            <div className="flex justify-center gap-6">
              <button
                onClick={() => {
                  setSubscribe("yes");
                  setStep("phone");
                }}
                className="px-6 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
              >
                Yes
              </button>
              <button
                onClick={() => setSubscribe("no")}
                className="px-6 py-2 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition"
              >
                No
              </button>
            </div>
          </>
        )}

        {/* Step 2: Enter WhatsApp Number */}
        {step === "phone" && (
          <div className="space-y-4">
            <label className="block text-gray-700 font-medium">
              Enter your WhatsApp number:
            </label>
            <input
              type="tel"
              placeholder="9876543210 or +919876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <button
              onClick={() => isValidPhone() && setStep("options")}
              disabled={!isValidPhone()}
              className="w-full px-6 py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition disabled:opacity-50"
            >
              Next →
            </button>
          </div>
        )}

        {/* Step 3: Choose Options */}
        {step === "options" && (
          <div className="space-y-4">
            <p className="text-gray-700 font-medium text-center">
              What type of updates do you want?
            </p>

            <div className="flex flex-col gap-4">
              {/* Custom Prompt */}
              <button
                onClick={() => setOption("custom")}
                className={`px-6 py-3 rounded-lg border font-medium transition ${
                  option === "custom"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white hover:bg-gray-50 border-gray-300"
                }`}
              >
                Custom Prompt
              </button>

              {/* Float Data Changes */}
              <button
                onClick={() => setOption("float-change")}
                className={`px-6 py-3 rounded-lg border font-medium transition ${
                  option === "float-change"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white hover:bg-gray-50 border-gray-300"
                }`}
              >
                Any Change in Float Data
              </button>
            </div>

            {/* Custom Prompt Input */}
            {option === "custom" && (
              <div className="mt-4">
                <label className="block text-gray-600 mb-2 font-medium">
                  Enter your custom notification prompt:
                </label>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="e.g., Notify me if salinity drops near the equator"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            )}

            {/* Confirm */}
            {option && (
              <div className="flex justify-center">
                <button
                  onClick={handleConfirm}
                  className="mt-6 px-6 py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition"
                >
                  Confirm Subscription
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Confirmation Message */}
        {confirmed && (
          <div className="text-center">
            <p className="text-green-600 font-semibold text-lg">
              ✅ You will now receive notifications via WhatsApp
            </p>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
