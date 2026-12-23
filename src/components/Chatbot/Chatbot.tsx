import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Chatbot.css';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  cta?: {
    label: string;
    url: string;
  };
  timestamp: string;
}

const QUICK_PROMPTS = [
  'What is the club?',
  'Tell me about Codefest',
  'How can I join?',
  'What teams are available?'
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg_welcome',
      sender: 'assistant',
      text: 'Hello! I am the GSoC Innovators Club developer assistant. Ask me about our journey, events (like Summer of Codefest 2.0), technical sessions, impact, or how to join our 9 specialized teams.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Scroll to bottom when messages update
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Handle ESC to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          message: text,
          history: messages.map((m) => ({
            role: m.sender,
            content: m.text
          }))
        })
      });

      const data = await response.json();

      if (response.ok && data.success && data.data) {
        const assistantMsg: Message = {
          id: `ast_${Date.now()}`,
          sender: 'assistant',
          text: data.data.reply,
          cta: data.data.cta,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        const fallbackMsg: Message = {
          id: `ast_err_${Date.now()}`,
          sender: 'assistant',
          text: data.message || 'Sorry, I encountered an issue retrieving the answer. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, fallbackMsg]);
      }
    } catch (err) {
      console.error('[Chatbot] Communication error:', err);
      const networkMsg: Message = {
        id: `ast_net_${Date.now()}`,
        sender: 'assistant',
        text: 'Network error. Could not connect to the club assistant service.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, networkMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage();
  };

  const handleCtaClick = (url: string) => {
    navigate(url);
    // On mobile view, collapse chatbot so user sees the page
    if (window.innerWidth <= 640) {
      setIsOpen(false);
    }
  };

  return (
    <div className="dev-chatbot-root">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          className="dev-chatbot-trigger"
          onClick={() => setIsOpen(true)}
          aria-label="Open GSoC Club Assistant"
          title="Open GSoC Club Assistant (>_)"
        >
          <span className="dev-trigger-icon">&gt;_</span>
          <span className="dev-trigger-glow" />
        </button>
      )}

      {/* Terminal Assistant Window */}
      {isOpen && (
        <aside
          className="dev-chatbot-window"
          role="dialog"
          aria-label="GSoC Club Assistant"
        >
          {/* Terminal Window Header */}
          <div className="dev-chat-header">
            <div className="dev-chat-header-left">
              <div className="dev-chat-status-dot" />
              <div className="dev-chat-title-group">
                <span className="dev-chat-title">GSoC Club Assistant</span>
                <span className="dev-chat-tag">vit-bhopal // ai</span>
              </div>
            </div>

            <div className="dev-chat-header-actions">
              <button
                className="dev-chat-close-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                title="Close (ESC)"
              >
                ×
              </button>
            </div>
          </div>

          {/* Subheader & Instruction */}
          <div className="dev-chat-subheader">
            <span>Ask about the club, events, projects or joining the community.</span>
          </div>

          {/* Quick Prompts Strip */}
          <div className="dev-chat-quick-prompts" aria-label="Suggested questions">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                className="dev-prompt-chip"
                onClick={() => handleSendMessage(prompt)}
                disabled={isLoading}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Message Thread */}
          <div className="dev-chat-messages" role="log" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`dev-chat-bubble-row ${msg.sender === 'user' ? 'is-user' : 'is-assistant'}`}
              >
                <div className="dev-bubble-header">
                  <span className="dev-bubble-role">
                    {msg.sender === 'user' ? 'USR $' : 'AST >'}
                  </span>
                  <span className="dev-bubble-time">{msg.timestamp}</span>
                </div>

                <div className="dev-bubble-content">
                  <p className="dev-bubble-text">{msg.text}</p>

                  {/* Join CTA Button if present */}
                  {msg.cta && (
                    <div className="dev-bubble-cta-row">
                      <button
                        className="dev-bubble-cta-btn"
                        onClick={() => handleCtaClick(msg.cta!.url)}
                      >
                        <span>{msg.cta.label}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="dev-chat-bubble-row is-assistant loading">
                <div className="dev-bubble-header">
                  <span className="dev-bubble-role">AST &gt;</span>
                  <span className="dev-bubble-time">thinking...</span>
                </div>
                <div className="dev-bubble-content">
                  <div className="dev-typing-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <form className="dev-chat-input-form" onSubmit={handleFormSubmit}>
            <span className="dev-input-cli-prompt">&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask something..."
              className="dev-chat-input"
              disabled={isLoading}
              aria-label="Ask GSoC Club Assistant"
            />
            <button
              type="submit"
              className="dev-chat-send-btn"
              disabled={!inputMessage.trim() || isLoading}
              aria-label="Send message"
            >
              →
            </button>
          </form>
        </aside>
      )}
    </div>
  );
}

export default Chatbot;
