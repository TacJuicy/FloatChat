"use client";

import { useEffect, useState, useRef } from "react";
import { FiMic, FiCamera, FiSend, FiSearch } from "react-icons/fi";

export default function SearchInput({ onSubmit }) {
  const placeholders = [
    "Ask anything about ARGO floats...",
    "Show me salinity profiles near the equator",
    "Compare BGC data in the Arabian Sea",
    "Find nearest floats to India",
    "Temperature trends in Pacific Ocean",
    "Ocean acidification data analysis",
  ];

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const inputRef = useRef(null);

  // Rotate placeholder every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && input.trim()) {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (input.trim()) {
      onSubmit(input);
      setInput("");
      inputRef.current?.blur();
    }
  };

  const handleMicClick = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInput("Voice input: Show me temperature data for Arabian Sea");
      }, 2000);
    }
  };

  const handleCameraClick = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setInput(`Image uploaded: ${file.name}`);
      }
    };
    input.click();
  };

  return (
    <div className="w-full flex flex-col justify-center items-center h-full px-4">
      {/* Main Search Container */}
      <div className="relative w-full max-w-3xl">
        <div
          className={`flex items-center w-full bg-white rounded-full shadow-lg transition-all duration-300 transform ${
            isFocused
              ? "scale-105 shadow-2xl ring-4 ring-blue-100"
              : "shadow-md hover:shadow-lg"
          } px-6 py-4`}
        >
          {/* Search Icon */}
          <FiSearch
            className={`text-xl mr-4 transition-colors duration-200 ${
              isFocused ? "text-blue-500" : "text-gray-400"
            }`}
          />

          {/* Input Field */}
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholders[index]}
            className="flex-1 bg-transparent outline-none text-gray-800 text-lg placeholder-gray-400"
          />

          {/* Action Icons */}
          <div className="flex items-center space-x-3 ml-4">
            {/* Microphone */}
            <button
              onClick={handleMicClick}
              className={`p-2 rounded-full transition-all duration-200 ${
                isRecording
                  ? "bg-red-500 text-white animate-pulse"
                  : "text-gray-500 hover:text-blue-500 hover:bg-blue-50"
              }`}
              title="Voice input"
            >
              <FiMic className="text-xl" />
            </button>

            {/* Camera */}
            <button
              onClick={handleCameraClick}
              className="p-2 rounded-full text-gray-500 hover:text-blue-500 hover:bg-blue-50 transition-all duration-200"
              title="Upload image"
            >
              <FiCamera className="text-xl" />
            </button>

            {/* Send */}
            {input.trim() && (
              <button
                onClick={handleSubmit}
                className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-200 transform hover:scale-110"
                title="Search"
              >
                <FiSend className="text-xl" />
              </button>
            )}
          </div>
        </div>

        {/* Recording Indicator */}
        {isRecording && (
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 bg-red-500 text-white px-4 py-2 rounded-full shadow-lg animate-pulse">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
              <span className="text-sm font-medium">Recording...</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Action Buttons */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {placeholders.slice(1, 4).map((placeholder, i) => (
          <button
            key={i}
            onClick={() => setInput(placeholder)}
            className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors duration-200 border border-blue-200"
          >
            {placeholder}
          </button>
        ))}
      </div>

      {/* Feature Hints */}
      <div className="mt-6 flex items-center justify-center space-x-6 text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <FiMic className="text-blue-500" />
          <span>Voice search</span>
        </div>
        <div className="flex items-center space-x-2">
          <FiCamera className="text-blue-500" />
          <span>Image upload</span>
        </div>
        <div className="flex items-center space-x-2">
          <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Enter</kbd>
          <span>to search</span>
        </div>
      </div>
    </div>
  );
}
