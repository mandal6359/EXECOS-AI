'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Mic } from 'lucide-react';

interface PremiumAIInputProps {
  placeholder?: string;
  onSubmit?: (message: string) => void;
  isLoading?: boolean;
}

export function PremiumAIInput({
  placeholder = 'Ask me anything...',
  onSubmit,
  isLoading = false,
}: PremiumAIInputProps) {
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSubmit?.(message);
      setMessage('');
    }
  };

  const handleVoice = () => {
    setIsListening(!isListening);
    // Voice input logic would go here
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative group"
      >
        <div
          className={`relative rounded-full border-2 transition-all duration-300 ${
            isFocused
              ? 'border-red-500 bg-gradient-to-r from-red-500/5 to-red-500/10 shadow-lg shadow-red-500/20'
              : 'border-slate-700 bg-slate-800/50'
          }`}
        >
          {/* Background gradient animation */}
          {isFocused && (
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500/10 via-transparent to-red-500/10 opacity-0"
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ pointerEvents: 'none' }}
            />
          )}

          <div className="flex items-center px-6 py-3">
            {/* Sparkle icon with animation */}
            <motion.div
              animate={{ rotate: isFocused ? 360 : 0 }}
              transition={{ duration: 2, repeat: isFocused ? Infinity : 0 }}
              className="mr-3 text-red-500"
            >
              <Sparkles size={20} />
            </motion.div>

            {/* Input field */}
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={placeholder}
              disabled={isLoading}
              className="flex-1 bg-transparent outline-none text-slate-100 placeholder-slate-500 disabled:opacity-50 text-sm"
            />

            {/* Voice button */}
            <motion.button
              type="button"
              onClick={handleVoice}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-full transition-colors mr-2 ${
                isListening
                  ? 'bg-red-500 text-white'
                  : 'text-slate-400 hover:text-red-500'
              }`}
              disabled={isLoading}
            >
              <Mic size={18} />
            </motion.button>

            {/* Submit button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={isLoading || !message.trim()}
              className={`p-2 rounded-full transition-all ${
                message.trim() && !isLoading
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'text-slate-500 cursor-not-allowed'
              }`}
            >
              <Send size={18} />
            </motion.button>
          </div>
        </div>

        {/* Loading animation */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute -bottom-8 left-0 text-xs text-red-500 font-medium"
            >
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Processing...
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>
    </div>
  );
}
