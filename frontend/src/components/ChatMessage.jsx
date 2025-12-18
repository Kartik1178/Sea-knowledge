import React from 'react';
import { Fish, User } from 'lucide-react';

const ChatMessage = ({ message, isUser }) => {
  return (
    <div
      className={`flex gap-3 mb-4 animate-in slide-in-from-bottom-4 duration-500 ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
          isUser
            ? 'bg-gradient-to-br from-cyan-400 to-blue-500'
            : 'bg-gradient-to-br from-blue-600 to-indigo-700'
        }`}
      >
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Fish className="w-5 h-5 text-white" />
        )}
      </div>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-tr-sm'
            : 'bg-white/95 backdrop-blur-sm text-gray-800 rounded-tl-sm shadow-lg border border-blue-100'
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
      </div>
    </div>
  );
};

export default ChatMessage;