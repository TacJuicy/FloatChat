"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import SearchInput from "@/components/SearchInput";
import ChatBox from "@/components/ChatBox";
import { Typewriter } from "react-simple-typewriter";

export default function ChatPage() {
  const [started, setStarted] = useState(false);
  const [initialQuery, setInitialQuery] = useState("");

  const handleSearch = (query) => {
    setInitialQuery(query);
    setStarted(true);
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />

      <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        {!started ? (
          <>
          <div className="flex flex-col items-center space-y-4">
            {/* Typing animation */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-blue-600 mb-35 ">
              <Typewriter
                words={["What can I do for you?"]}
                loop={1}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={0}
                delaySpeed={1500}
              />
            </h1>
  
            {/* Search input */}
            <SearchInput onSubmit={handleSearch} />
            </div>
          </>
        ) : (
          <ChatBox initialQuery={initialQuery} />
        )}
      </div>
    </div>
  );
}
