/* eslint-disable react/no-unescaped-entities */

'use client';

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send } from "lucide-react";
import { findBestMatch } from "@/lib/SearchKnowledge";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Array<{ text: string, sender: 'bot' | 'user' }>>([]);
  const [hasWelcomed, setHasWelcomed] = useState(false);

  useEffect(() => {
    if (open && !hasWelcomed) {
      setHasWelcomed(true);
      setTimeout(() => {
        setMessages([{ text: "How can I help you today?", sender: 'bot' }]);
      }, 300);
    }
  }, [hasWelcomed, open]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const userMsg = message.trim();
    setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
    setMessage("");

    setTimeout(() => {
      const isGreeting = /^(hi|hello|hey|yo|namaste|hola|satsriakaal|sat sri akaal)\b/i.test(userMsg);
      const reply = isGreeting
        ? "Sat Sri Akaal ji 🙏🏼"
        : findBestMatch(userMsg);
        
      setMessages(prev => [...prev, { text: reply, sender: 'bot' }]);
    }, 600);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <button
          onClick={() => setOpen(!open)}
          className={`p-3 rounded-full cursor-pointer shadow-lg transition-all ${
            open ? 'bg-rose-600' : 'bg-gradient-to-br from-blue-500 to-purple-600'
          } text-white`}
        >
          {open ? <X size={20} /> : <MessageSquare size={20} />}
        </button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="fixed bottom-20 right-6 z-40 w-[360px] h-[450px] rounded-lg shadow-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-3 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center">
              <div className="bg-white/20 p-1 rounded-full mr-2">
                <span className="text-sm">🤖</span>
              </div>
              <div className="text-left">
                <h2 className="font-semibold text-base">DevGuide</h2>
                <p className="text-sm opacity-90">Prerit's Assistant</p>
              </div>
            </div>

            {/* Greeting */}
            <div className="px-3 py-4 text-center bg-gray-50 dark:bg-gray-700/30">
              <p className="text-base text-gray-600 dark:text-gray-300">
                🙏 Sat Sri Akaal Ji<br />Let’s make things easier — ask me anything!
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 px-3 py-2 overflow-y-auto space-y-2">
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`px-3 py-2 max-w-[80%] text-base rounded-lg ${
                      msg.sender === 'user'
                        ? 'bg-blue-500 text-white rounded-br-none'
                        : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-bl-none shadow-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Input */}
            <div className="p-2 bg-white dark:bg-gray-800 border-t dark:border-gray-700">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask about Prerit..."
                  className="w-full pl-3 pr-8 py-1.5 text-base rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 text-black dark:text-white"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="absolute right-0 bg-blue-500 text-white p-3 rounded-full cursor-pointer hover:bg-blue-600 disabled:opacity-50"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
