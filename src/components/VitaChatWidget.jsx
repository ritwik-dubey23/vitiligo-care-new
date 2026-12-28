import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  MessageCircle,
  X,
  Send,
  RotateCcw,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  MessageSquarePlus,
} from 'lucide-react';
import {
  streamVitaMessage,
  sendVitaMessage,
  sendVitaFeedback,
  extractApiError,
} from '../services/api.js';
import { BrandEmblem } from './BrandLogo.jsx';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

const SUGGESTED_QUESTIONS = [
  'Is vitiligo contagious?',
  'What treatments does Vitiligo Care explain?',
  'How do I request a consultation?',
  'When should I see a dermatologist?',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'model',
  text: "Hello, I'm Vita – Your Skin Care Assistant. I can share quick educational answers about vitiligo, explain our treatments, or help you book a consultation in Ujjain.\n\nPlease note that I cannot diagnose conditions or prescribe medication.",
};

export default function VitaChatWidget() {
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [streamingId, setStreamingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [followUps, setFollowUps] = useState([]);
  const [feedbackMap, setFeedbackMap] = useState({});
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);
  const isSendingRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
    }
  }, [isOpen, messages, followUps, isSending]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  async function handleSend(textOverride) {
    const trimmed = (typeof textOverride === 'string' ? textOverride : inputValue).trim();
    if (!trimmed || isSending || isSendingRef.current) return;

    isSendingRef.current = true;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setErrorMsg('');
    setFollowUps([]);

    const now = Date.now();
    const userMessage = { id: `user-${now}`, role: 'user', text: trimmed };
    const assistantId = `model-${now + 1}`;
    const placeholderMessage = { id: assistantId, role: 'model', text: '' };

    const nextHistory = messages
      .filter((m) => m.id !== 'welcome' && m.text.trim())
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMessage, placeholderMessage]);
    setInputValue('');
    setIsSending(true);
    setStreamingId(assistantId);

    let receivedAnyDelta = false;
    let streamErrorMsg = '';

    const fallbackToStandardChat = async () => {
      try {
        const res = await sendVitaMessage({ message: trimmed, history: nextHistory });
        if (res?.reply) {
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, text: res.reply } : m))
          );
          setFollowUps(Array.isArray(res.followUps) ? res.followUps : []);
          return true;
        }
      } catch (fallbackErr) {
        const parsed = extractApiError(
          fallbackErr,
          streamErrorMsg || 'Vita is unable to reply right now. Please try again in a moment.'
        );
        streamErrorMsg = parsed.message;
      }
      return false;
    };

    try {
      await streamVitaMessage({
        message: trimmed,
        history: nextHistory,
        signal: controller.signal,
        onDelta: (chunk) => {
          if (chunk) receivedAnyDelta = true;
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, text: m.text + chunk } : m))
          );
        },
        onDone: async (nextFollowUps) => {
          if (!receivedAnyDelta) {
            const recovered = await fallbackToStandardChat();
            isSendingRef.current = false;
            setStreamingId(null);
            setIsSending(false);
            if (!recovered) {
              setMessages((prev) => prev.filter((m) => !(m.id === assistantId && !m.text.trim())));
              setErrorMsg(
                streamErrorMsg || 'Vita could not generate a response right now. Please try again shortly.'
              );
            }
            return;
          }
          isSendingRef.current = false;
          setStreamingId(null);
          setIsSending(false);
          setFollowUps(nextFollowUps);
        },
        onError: async (msg) => {
          streamErrorMsg = msg;
          if (!receivedAnyDelta) {
            const recovered = await fallbackToStandardChat();
            isSendingRef.current = false;
            setStreamingId(null);
            setIsSending(false);
            if (!recovered) {
              setMessages((prev) => prev.filter((m) => !(m.id === assistantId && !m.text.trim())));
              setErrorMsg(streamErrorMsg || msg);
            }
            return;
          }
          isSendingRef.current = false;
          setStreamingId(null);
          setIsSending(false);
          setMessages((prev) => prev.filter((m) => !(m.id === assistantId && !m.text.trim())));
          setErrorMsg(msg);
        },
      });
    } catch (err) {
      if (err?.name === 'AbortError') {
        isSendingRef.current = false;
        return;
      }
      if (!receivedAnyDelta) {
        const recovered = await fallbackToStandardChat();
        isSendingRef.current = false;
        setStreamingId(null);
        setIsSending(false);
        if (!recovered) {
          setMessages((prev) => prev.filter((m) => !(m.id === assistantId && !m.text.trim())));
          setErrorMsg(
            streamErrorMsg || 'Vita is unable to reply right now. Please try again in a moment.'
          );
        }
        return;
      }
      isSendingRef.current = false;
      setStreamingId(null);
      setIsSending(false);
      setMessages((prev) => prev.filter((m) => !(m.id === assistantId && !m.text.trim())));
      setErrorMsg('Vita is unable to reply right now. Please try again in a moment.');
    }
  }

  function handleFeedback(messageId, rating) {
    setFeedbackMap((prev) => ({ ...prev, [messageId]: rating }));
    sendVitaFeedback({ messageId, rating });
  }

  function handleAskNewQuestion() {
    setInputValue('');
    inputRef.current?.focus();
  }

  function handleReset() {
    abortRef.current?.abort();
    isSendingRef.current = false;
    setMessages([INITIAL_MESSAGE]);
    setFollowUps([]);
    setFeedbackMap({});
    setErrorMsg('');
    setInputValue('');
    setIsSending(false);
    setStreamingId(null);
    setTimeout(() => inputRef.current?.focus(), 60);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const lastModelMsg = [...messages].reverse().find((m) => m.role === 'model' && m.id !== 'welcome');

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="vita-launcher"
            type="button"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.92, y: 8 }}
            animate={prefersReduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.92, y: 6 }}
            whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
            onClick={() => setIsOpen(true)}
            aria-label="Open Vita – Your Skin Care Assistant"
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 bg-[#243D35] text-[#F5F1E9] hover:bg-[#1B2F28] transition-colors px-4 py-3 rounded-full shadow-lg border border-[#D8C8B4]/50 min-h-[48px] cursor-pointer"
          >
            <MessageCircle className="w-4.5 h-4.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span className="text-sm font-medium whitespace-nowrap">Ask Vita</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="vita-panel"
            role="dialog"
            aria-modal="false"
            aria-label="Vita – Your Skin Care Assistant"
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            style={{ transformOrigin: 'bottom right' }}
            className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 z-50 w-full sm:w-[415px] h-[85vh] sm:h-[590px] max-h-[710px] bg-[#FFFFFF] sm:rounded-2xl border border-[#D4CFC5] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-[#243D35] text-[#F5F1E9] px-4 py-3 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandEmblem size={30} variant="light" />
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold leading-tight truncate">
                    Vita – Your Skin Care Assistant
                  </h2>
                  <p className="text-[11px] text-[#E6EAE2] mt-0.5 truncate">
                    Fast educational guidance · Not a diagnosis
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Start new conversation"
                  aria-label="Start new conversation"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#E6EAE2] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#F5F1E9] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F5F1E9]">
              {messages.map((msg) => {
                const isStreamingThis = streamingId === msg.id;
                const isAnsweredModel =
                  msg.role === 'model' && msg.id !== 'welcome' && !isStreamingThis && msg.text.trim();
                const rating = feedbackMap[msg.id];

                return (
                  <div key={msg.id} className="space-y-1.5">
                    <div
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[88%] px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-wrap rounded-xl ${
                          msg.role === 'user'
                            ? 'bg-[#243D35] text-[#F5F1E9]'
                            : 'bg-[#FFFFFF] text-[#292C29] border border-[#D4CFC5]'
                        }`}
                      >
                        {msg.text ? (
                          <>
                            {msg.text}
                            {isStreamingThis && (
                              <span
                                aria-hidden="true"
                                className="inline-block w-1.5 h-3.5 bg-[#243D35] ml-0.5 align-middle animate-pulse"
                              />
                            )}
                          </>
                        ) : (
                          <span className="inline-flex items-center gap-1 py-1" aria-label="Vita is typing">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#243D35]/60 animate-bounce [animation-delay:-0.2s]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#243D35]/60 animate-bounce [animation-delay:-0.1s]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#243D35]/60 animate-bounce" />
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quick Feedback Bar right after each completed answer */}
                    {isAnsweredModel && (
                      <div className="flex flex-wrap items-center gap-1.5 pl-1">
                        {rating ? (
                          <span className="text-[11px] font-medium text-[#243D35]">
                            {rating === 'up'
                              ? 'Thanks — glad this helped!'
                              : 'Thanks for the feedback.'}
                          </span>
                        ) : (
                          <>
                            <span className="text-[11px] text-[#525752]">Helpful?</span>
                            <button
                              type="button"
                              onClick={() => handleFeedback(msg.id, 'up')}
                              aria-label="Mark answer as helpful"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#D4CFC5] bg-[#FFFFFF] text-[11px] text-[#243D35] hover:bg-[#E6EAE2] transition-colors cursor-pointer"
                            >
                              <ThumbsUp className="w-3 h-3" aria-hidden="true" />
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => handleFeedback(msg.id, 'down')}
                              aria-label="Mark answer as not helpful"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#D4CFC5] bg-[#FFFFFF] text-[11px] text-[#525752] hover:bg-[#ECE3D7] transition-colors cursor-pointer"
                            >
                              <ThumbsDown className="w-3 h-3" aria-hidden="true" />
                              No
                            </button>
                          </>
                        )}

                        {lastModelMsg?.id === msg.id && (
                          <button
                            type="button"
                            onClick={handleAskNewQuestion}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-[#243D35] hover:underline cursor-pointer ml-auto"
                          >
                            <MessageSquarePlus className="w-3 h-3" aria-hidden="true" />
                            New question
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Initial Suggested Questions */}
              {messages.length === 1 && !isSending && (
                <div className="pt-1">
                  <p className="text-[11px] font-medium text-[#525752] mb-2">Quick questions</p>
                  <div className="flex flex-col gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleSend(q)}
                        className="text-left text-xs px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#D4CFC5] text-[#243D35] hover:bg-[#E6EAE2] transition-colors cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Fresh Contextual Follow-Up Questions After Each Answer */}
              {!isSending && followUps.length > 0 && (
                <div className="pt-1.5">
                  <p className="text-[11px] font-medium text-[#525752] mb-1.5">
                    Ask next
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {followUps.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleSend(q)}
                        className="text-left text-xs px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#A8B5A0] text-[#243D35] hover:bg-[#243D35] hover:text-[#F5F1E9] transition-colors cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2 bg-[#FFF4F2] border border-[#E5B8B2] text-[#7A2018] px-3 py-2.5 rounded-lg text-xs leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="bg-[#FFFFFF] border-t border-[#D4CFC5] px-3 py-2.5 flex items-end gap-2 shrink-0"
            >
              <label htmlFor="vita-input" className="sr-only">
                Type your question for Vita
              </label>
              <textarea
                ref={inputRef}
                id="vita-input"
                rows={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a question..."
                disabled={isSending}
                maxLength={1000}
                className="flex-1 resize-none border border-[#D4CFC5] rounded-lg px-3 py-2.5 text-sm text-[#292C29] placeholder:text-[#747A74] focus:border-[#243D35] focus:outline-none bg-[#F5F1E9] disabled:opacity-60 max-h-24"
              />
              <button
                type="submit"
                disabled={isSending || !inputValue.trim()}
                aria-label="Send message"
                className="w-11 h-11 rounded-lg bg-[#243D35] text-[#F5F1E9] flex items-center justify-center hover:bg-[#1B2F28] transition-colors disabled:opacity-45 shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
