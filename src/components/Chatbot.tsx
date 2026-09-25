import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Loader2, LogIn, ArrowRight } from 'lucide-react';
import { getTimeGreeting, getApplicantFirstName } from '../utils/greetingHelper';
import { generateKnowledgeBaseResponse } from '../services/knowledgeBase';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  action?: {
    type: 'login-redirect';
    label: string;
  };
}

interface ChatbotProps {
  onNavigateLogin?: () => void;
  isLoggedIn?: boolean;
  userEmail?: string;
  currentView?: string;
  applicantName?: string;
}

export function Chatbot({
  onNavigateLogin,
  isLoggedIn = false,
  userEmail = '',
  currentView = 'home',
  applicantName
}: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const redirectTimerRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-arthsetu-chatbot', handleOpen);
    return () => window.removeEventListener('open-arthsetu-chatbot', handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const timeGreeting = getTimeGreeting();
      const displayName = applicantName || getApplicantFirstName(null, userEmail);
      const welcomeText = isLoggedIn
        ? `${timeGreeting} ${displayName}! I am ArthSetu, your official digital assistant. How can I help you navigate and apply for government schemes or subsidies today?`
        : 'Hello! I am ArthSetu, your official digital assistant. How can I help you understand government schemes today?';

      setMessages([
        {
          id: 'welcome',
          role: 'model',
          text: welcomeText
        }
      ]);
    }
  }, [isOpen, isLoggedIn, applicantName, userEmail]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const isGreetingMessage = (text: string) => {
    const clean = text.trim().toLowerCase();
    return /^(hi+|hello+|hey+|namaste|greetings)[!.,? ]*$/i.test(clean);
  };

  const isLoginRequest = (text: string) => {
    const clean = text.trim().toLowerCase();
    return /^(login|log in|sign in|signin)[!.,? ]*$/i.test(clean);
  };

  const processMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Check if user is greeting with "Hi" or requesting login
    if (isGreetingMessage(text) || isLoginRequest(text)) {
      if (isLoggedIn) {
        const timeGreeting = getTimeGreeting();
        const displayName = applicantName || getApplicantFirstName(null, userEmail);
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: `${timeGreeting} ${displayName}! You are logged in. How can I assist you with government schemes, subsidies, or loan navigation today?`
        };
        setMessages((prev) => [...prev, botMessage]);
        return;
      }

      if (currentView === 'login-applicant') {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: 'Hello! You are currently on the login page. Please enter your email and password above to log in and access your scheme matching dashboard.'
        };
        setMessages((prev) => [...prev, botMessage]);
        return;
      }

      // User is not logged in: ask to login and redirect to login page
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'Hello! Please log in to your account first so I can assist you with personalized scheme recommendations and eligibility assessments. Redirecting you to the login page now...',
        action: {
          type: 'login-redirect',
          label: 'Go to Login Page'
        }
      };
      setMessages((prev) => [...prev, botMessage]);

      // Trigger automatic redirection after 1.5 seconds
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
      redirectTimerRef.current = setTimeout(() => {
        onNavigateLogin?.();
        setIsOpen(false);
      }, 1500);

      return;
    }

    // Otherwise, handle regular scheme query with backend
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.text,
          history: messages.filter(m => m.id !== 'welcome').map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Chat API responded with status ${response.status}`);
      }

      const data = await response.json();
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: data.response || generateKnowledgeBaseResponse(userMessage.text),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.warn('Chat API offline/failed, delivering verified MoSJE knowledge base response:', error);
      // Zero-failure fallback: deliver high-quality instant answer directly from local database
      const fallbackText = generateKnowledgeBaseResponse(userMessage.text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: fallbackText,
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    processMessage(inputValue);
  };

  const handleDirectLoginRedirect = () => {
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
    }
    onNavigateLogin?.();
    setIsOpen(false);
  };

  const quickChips = [
    { label: '👋 Say Hi', query: 'Hi' },
    { label: '📋 View Schemes', query: 'What concessional schemes are available for marginalized entrepreneurs?' },
    { label: '🏢 Channel Partners', query: 'How do I apply through State Channelizing Agencies?' },
    { label: '🔑 Login', query: 'login' }
  ];

  return (
    <>
      {/* Floating Action Button & Teaser Pill */}
      <div className={`fixed bottom-6 right-6 flex items-center gap-2.5 z-50 transition-all duration-300 ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'}`}>
        {!isLoggedIn && (
          <button
            onClick={() => {
              setIsOpen(true);
              setTimeout(() => {
                processMessage('Hi');
              }, 250);
            }}
            className="hidden sm:flex items-center gap-1.5 bg-white/95 backdrop-blur border border-[#EBE8E0] hover:border-[#E87A3E] py-2 px-3.5 rounded-full shadow-md hover:shadow-xl text-xs font-semibold text-[#36453B] hover:text-[#E87A3E] transition-all cursor-pointer hover:scale-105 hover:-translate-y-0.5 active:scale-95 group"
            title="Click to say Hi & get started"
          >
            <span className="group-hover:rotate-12 transition-transform inline-block">👋</span>
            <span>Click <strong>"Hi"</strong> to start</span>
          </button>
        )}

        <button
          onClick={() => setIsOpen(true)}
          className="p-4 rounded-full bg-[#E87A3E] hover:bg-[#d66b32] text-white shadow-lg hover:shadow-2xl hover:-translate-y-1.5 hover:scale-105 transition-all duration-300 relative group cursor-pointer active:scale-95"
          aria-label="Open chat"
        >
          <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#467A63] border-2 border-white rounded-full"></span>
        </button>
      </div>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 w-[92vw] sm:w-[420px] h-[82vh] max-h-[620px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 transition-all duration-300 origin-bottom-right border border-[#EBE8E0] ${
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-[#36453B] text-white rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 hover:scale-105 flex items-center justify-center transition-all cursor-default">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg leading-tight">ArthSetu Assistant</h3>
              <p className="text-xs text-white/80 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                {isLoggedIn ? `Logged in (${userEmail})` : 'Online & Ready to help'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/20 hover:rotate-90 rounded-full transition-all duration-300 cursor-pointer"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF9F6]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3.5 transition-all duration-200 hover:shadow-md ${
                  msg.role === 'user'
                    ? 'bg-[#E87A3E] text-white rounded-br-sm shadow-sm'
                    : 'bg-white border border-[#EBE8E0] hover:border-[#36453B]/20 text-[#36453B] rounded-bl-sm shadow-sm'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                {msg.action?.type === 'login-redirect' && (
                  <button
                    onClick={handleDirectLoginRedirect}
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#36453B] hover:bg-[#2A362E] text-white rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow-md hover:scale-105 active:scale-95 cursor-pointer group/loginbtn"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    {msg.action.label}
                    <ArrowRight className="w-3.5 h-3.5 group-hover/loginbtn:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-[#EBE8E0] rounded-2xl rounded-bl-sm p-3.5 shadow-sm flex items-center gap-2.5">
                <Loader2 className="w-4 h-4 animate-spin text-[#A85832]" />
                <span className="text-xs text-[#36453B] font-medium animate-pulse">Consulting 1,000 verified schemes...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3.5 py-2 bg-white border-t border-[#EBE8E0] flex items-center gap-2 overflow-x-auto no-scrollbar">
          {quickChips.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => processMessage(chip.query)}
              disabled={isLoading}
              className="shrink-0 px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#EBE8E0] text-xs font-medium text-[#36453B] hover:bg-[#E87A3E] hover:text-white hover:border-[#E87A3E] hover:scale-105 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-xs active:scale-95"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-[#EBE8E0] rounded-b-2xl">
          <div className="flex items-center gap-2 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type 'Hi' or ask about schemes..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:bg-white hover:shadow-sm transition-all text-[#36453B] text-sm pr-12"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="absolute right-1.5 p-2 bg-[#36453B] hover:bg-[#2A362E] text-white rounded-lg transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
