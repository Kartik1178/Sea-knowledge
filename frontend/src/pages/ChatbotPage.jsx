import React, { useState, useRef, useEffect } from 'react';
import { Send, Waves, Anchor, Shell } from 'lucide-react';
import ChatMessage from '../components/ChatMessage';
import QuickPrompts from '../components/QuickPrompts';
import { getMarineResponse, welcomeMessage, quickPrompts } from '../mock/marineData';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    { text: welcomeMessage, isUser: false, id: 1 }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (messageText = null) => {
    const textToSend = messageText || inputValue.trim();
    
    if (!textToSend) return;

    // Add user message
    const userMessage = {
      text: textToSend,
      isUser: true,
      id: Date.now()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const response = getMarineResponse(textToSend);
      const botMessage = {
        text: response,
        isUser: false,
        id: Date.now() + 1
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handlePromptClick = (prompt) => {
    handleSendMessage(prompt);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 animate-float">
          <Waves className="w-16 h-16 text-blue-400/20" />
        </div>
        <div className="absolute top-40 right-20 animate-float-delayed">
          <Shell className="w-12 h-12 text-cyan-400/20" />
        </div>
        <div className="absolute bottom-40 left-1/4 animate-float">
          <Anchor className="w-14 h-14 text-blue-300/20" />
        </div>
        <div className="absolute bottom-20 right-1/3 animate-float-delayed">
          <Waves className="w-20 h-20 text-indigo-400/20" />
        </div>
      </div>

      {/* Gradient overlays for depth effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/30 to-blue-950/50 pointer-events-none"></div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 h-screen flex flex-col">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl shadow-xl">
              <Waves className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
              Marine Aquatic Assistant
            </h1>
          </div>
          <p className="text-blue-200 text-sm">Explore the wonders of ocean life</p>
        </div>

        {/* Chat container */}
        <div className="flex-1 bg-white/5 backdrop-blur-md rounded-3xl shadow-2xl border border-white/10 flex flex-col overflow-hidden">
          {/* Messages area */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message.text}
                isUser={message.isUser}
              />
            ))}
            
            {isTyping && (
              <div className="flex gap-3 mb-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
                  <Waves className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl rounded-tl-sm px-4 py-3 shadow-lg border border-blue-100">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick prompts - show only at start */}
          {messages.length === 1 && (
            <div className="px-6">
              <QuickPrompts prompts={quickPrompts} onPromptClick={handlePromptClick} />
            </div>
          )}

          {/* Input area */}
          <div className="px-6 py-4 border-t border-white/10 bg-white/5">
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <Textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about marine life, ocean creatures, or aquatic ecosystems..."
                  className="resize-none bg-white/90 backdrop-blur-sm border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-2xl min-h-[60px] max-h-[120px] text-gray-800 placeholder:text-gray-500"
                  rows={1}
                />
              </div>
              <Button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim()}
                className="h-[60px] px-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-4">
          <p className="text-blue-300/60 text-xs">Mock data mode - Real AI integration coming soon</p>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;