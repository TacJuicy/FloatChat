"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function NotificationsPage() {
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState("phone"); // start directly at phone
  const [option, setOption] = useState(null);
  const [customPrompt, setCustomPrompt] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const isValidPhone = () =>
    /^\d{10}$/.test(phone) || /^\+91\d{10}$/.test(phone);

  const handleConfirm = () => setConfirmed(true);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 pt-8 sm:pt-12">
        <div className="w-full max-w-lg sm:max-w-xl bg-white rounded-2xl shadow-md p-6 sm:p-8 space-y-6">
          {/* Title */}
          <h1 className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-blue-700">
            {/* WhatsApp SVG */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-6 h-6 sm:w-8 sm:h-8 text-green-500"
            >
                <path d="M20.52 3.48A11.84 11.84 0 0 0 12 0C5.37 0 .02 5.37 0 12c0 2.1.55 4.12 1.61 5.92L0 24l6.27-1.64A11.86 11.86 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.19-1.24-6.19-3.48-8.52zM12 22c-1.84 0-3.63-.5-5.19-1.45l-.37-.22-3.73.98 1-3.63-.24-.38A9.96 9.96 0 0 1 2 12C2 6.49 6.49 2 12 2c2.66 0 5.18 1.04 7.07 2.93A9.94 9.94 0 0 1 22 12c0 5.51-4.49 10-10 10zm5.12-7.75c-.28-.14-1.65-.81-1.91-.91-.26-.1-.45-.14-.64.14-.19.28-.74.91-.91 1.1-.17.19-.34.21-.62.07-.28-.14-1.18-.44-2.25-1.41-.83-.74-1.39-1.65-1.56-1.93-.17-.28-.02-.43.13-.57.13-.13.28-.34.42-.51.14-.17.19-.28.28-.47.09-.19.04-.36-.02-.51-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36s-1 1-1 2.42 1.02 2.81 1.16 3c.14.19 2.02 3.08 4.9 4.32.68.29 1.21.46 1.62.58.68.22 1.3.19 1.79.11.55-.08 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.26-.19-.54-.33z" />
            </svg>

            WhatsApp Notifications
            </h1>

          <p className="text-gray-600 text-sm sm:text-base">
            Enter your number and choose the type of updates you want to receive.
          </p>

          {/* Step 1: Enter WhatsApp Number */}
          {step === "phone" && (
            <div className="space-y-4">
              <label className="block text-gray-700 font-medium text-sm sm:text-base">
                WhatsApp Number
              </label>
              <input
                type="tel"
                placeholder="9876543210 or +919876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
              />
              <button
                onClick={() => isValidPhone() && setStep("options")}
                disabled={!isValidPhone()}
                className="w-full px-4 py-3 sm:px-6 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50 text-sm sm:text-base"
              >
                Next →
              </button>
            </div>
          )}

          {/* Step 2: Choose Options */}
          {step === "options" && (
            <div className="space-y-4">
              <p className="text-gray-700 font-medium text-center text-sm sm:text-base">
                Select the type of notifications:
              </p>

              <div className="flex flex-col gap-4">
                <button
                  onClick={() => setOption("custom")}
                  className={`px-4 sm:px-6 py-3 rounded-lg border font-medium transition text-sm sm:text-base ${
                    option === "custom"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white hover:bg-gray-50 border-gray-300"
                  }`}
                >
                  Custom Prompt
                </button>

                <button
                  onClick={() => setOption("float-change")}
                  className={`px-4 sm:px-6 py-3 rounded-lg border font-medium transition text-sm sm:text-base ${
                    option === "float-change"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white hover:bg-gray-50 border-gray-300"
                  }`}
                >
                  Any Change in Float Data
                </button>
              </div>

              {option === "custom" && (
                <div className="mt-4">
                  <label className="block text-gray-600 mb-2 font-medium text-sm sm:text-base">
                    Custom Notification Prompt
                  </label>
                  <textarea
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="e.g., Notify me if salinity drops near the equator"
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
                  />
                </div>
              )}

              {option && (
                <div className="flex justify-center">
                  <button
                    onClick={handleConfirm}
                    className="mt-4 sm:mt-6 px-4 sm:px-6 py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition text-sm sm:text-base"
                  >
                    Confirm Subscription
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Confirmation */}
          {confirmed && (
            <div className="text-center">
              <p className="text-green-600 font-semibold text-base sm:text-lg">
                ✅ You will now receive notifications via WhatsApp
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
