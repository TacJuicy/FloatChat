"use client";

import { useState, useEffect, useRef } from "react";
import { 
  FiThumbsUp, FiThumbsDown, FiRefreshCw, 
  FiShare2, FiCopy, FiMoreHorizontal, FiSend 
} from "react-icons/fi";

export default function ChatBox({ initialQuery }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // ✅ Send initial query only once
  const initialSentRef = useRef(false);

  const scrollToBottom = () => {
    // Scroll only if messages exist
    if (messagesEndRef.current && messages.length > 0) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (initialQuery && !initialSentRef.current) {
      sendMessage(initialQuery);
      initialSentRef.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  const sendMessage = (customInput) => {
    const text = customInput ?? input;
    if (!text.trim()) return;

    const userMessage = { role: "user", content: text, id: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    if (!customInput) setInput(""); // clear input only when user types
    setIsTyping(true);

    // Auto-resize reset
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    // ✅ Ensure assistant responds only once per message
    setTimeout(() => {
      const assistantMessage = {
        role: "assistant",
        content: "Thanks for your question! I'm here to help you with ARGO float data and ocean research. This is where the AI response will appear once the backend is integrated.",
        id: Date.now()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
  };

  const MessageActions = ({ isUser }) => {
    if (isUser) return null;
    return (
      <div className="flex items-center space-x-1 mt-3 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
        <button className="p-2 hover:bg-gray-100 rounded-full"><FiThumbsUp className="w-4 h-4 text-gray-400 hover:text-green-600"/></button>
        <button className="p-2 hover:bg-gray-100 rounded-full"><FiThumbsDown className="w-4 h-4 text-gray-400 hover:text-red-600"/></button>
        <button className="p-2 hover:bg-gray-100 rounded-full"><FiRefreshCw className="w-4 h-4 text-gray-400 hover:text-blue-600"/></button>
        <button className="p-2 hover:bg-gray-100 rounded-full"><FiShare2 className="w-4 h-4 text-gray-400 hover:text-blue-600"/></button>
        <button className="p-2 hover:bg-gray-100 rounded-full"><FiCopy className="w-4 h-4 text-gray-400 hover:text-blue-600"/></button>
        <button className="p-2 hover:bg-gray-100 rounded-full"><FiMoreHorizontal className="w-4 h-4 text-gray-400 hover:text-gray-700"/></button>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden mx-auto bg-white">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto ">
        <div className="w-screen mx-auto px-6 py-8">
          {messages.map((msg) => (
            <div key={msg.id} className="mb-12 animate-in slide-in-from-bottom-4 duration-500 ease-out">
              {msg.role === "user" ? (
                <div className="flex justify-end">
                  <div className="flex items-start space-x-4 max-w-[80%]">
                    <div className="flex-1 min-w-0">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-4 rounded-3xl rounded-br-lg shadow-lg">
                        <p className="text-[15px] leading-relaxed">{msg.content}</p>
                      </div>
                    </div>
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full flex items-center justify-center shadow-md">
                        <span className="text-sm font-semibold text-blue-700">You</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex justify-start group">
                  <div className="flex items-start space-x-4 max-w-[85%]">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                        <div className="w-5 h-5 bg-white transform rotate-45 rounded-sm"></div>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="bg-gray-50 px-6 py-4 rounded-3xl rounded-bl-lg shadow-sm border border-gray-100">
                        <p className="text-gray-800 text-[15px] leading-relaxed">{msg.content}</p>
                      </div>
                      <MessageActions isUser={false} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="mb-12">
              <div className="flex justify-start">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md animate-pulse">
                      <div className="w-5 h-5 bg-white transform rotate-45 rounded-sm"></div>
                    </div>
                  </div>
                  <div className="bg-gray-50 px-6 py-4 rounded-3xl rounded-bl-lg shadow-sm border border-gray-100">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t bg-gradient-to-r from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className={`relative ${isFocused ? 'transform scale-[1.02]' : ''}`}>
            <div className={`flex items-end space-x-4 bg-white rounded-3xl shadow-lg border-2 ${
              isFocused 
                ? 'border-blue-400 ring-4 ring-blue-100' 
                : 'border-gray-200 hover:border-gray-300'
            }`}>
              <div className="flex-1 p-2">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="Ask me anything about ARGO floats and ocean data..."
                  rows={1}
                  className="w-full px-4 py-3 resize-none focus:outline-none text-[15px] leading-relaxed bg-transparent"
                  style={{ minHeight: '48px', maxHeight: '120px' }}
                />
              </div>
              <div className="p-2">
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isTyping}
                  className={`p-3 rounded-2xl transition-all ${
                    input.trim() && !isTyping
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:scale-110'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <FiSend className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 px-2 text-xs text-gray-400">
              <span>Press <kbd className="px-2 py-1 bg-gray-100 rounded">Enter</kbd> to send</span>
              {input.length > 0 && <span>{input.length} characters</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
