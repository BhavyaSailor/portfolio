import { useEffect, useRef, useState } from 'react';
import { emailHref, profile } from '../data/profile.js';

const GREETING =
  'Hi, I’m Bhavya’s portfolio assistant. Ask me about skills, projects, education or how to get in touch.';

const STARTERS = [
  'What are Bhavya’s strongest skills?',
  'Summarize the projects',
  'What is Bhavya’s education?',
  'How can I contact Bhavya?',
];

const LINK_RE = /(https?:\/\/[^\s)]*[^\s).,;:!?]|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

// Turns URLs and emails in a reply into links, without injecting any HTML.
function renderText(text) {
  return text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    const isEmail = !part.startsWith('http');
    return (
      <a
        key={i}
        href={isEmail ? `mailto:${part}` : part}
        {...(isEmail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {part}
      </a>
    );
  });
}

export default function AskBhavya() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: 0, role: 'assistant', text: GREETING, greeting: true }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const idRef = useRef(1);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const wasOpen = useRef(false);
  const abortRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    else if (wasOpen.current) launcherRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const nextId = () => idRef.current++;

  const send = async (raw) => {
    const text = raw.trim();
    if (!text || loading) return;

    const history = messages
      .filter((m) => !m.greeting && !m.error)
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((m) => [...m, { id: nextId(), role: 'user', text }]);
    setInput('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 30000);

    let failure = null;
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.answer) {
        failure = data.error || 'The assistant could not answer right now.';
      } else {
        setMessages((m) => [...m, { id: nextId(), role: 'assistant', text: data.answer }]);
      }
    } catch (err) {
      if (timedOut) {
        failure = 'That took too long. Please try again.';
      } else {
        failure = 'I couldn’t reach the assistant. Check your connection and try again.';
      }
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }

    if (failure) {
      setMessages((m) => [
        ...m,
        { id: nextId(), role: 'assistant', error: true, text: `${failure} You can also email Bhavya at ${profile.email}.` },
      ]);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  const hasAsked = messages.some((m) => m.role === 'user');

  if (!open) {
    return (
      <button ref={launcherRef} type="button" className="ask-launcher" onClick={() => setOpen(true)}>
        <span className="ask-icon" aria-hidden="true">
          <i style={{ background: 'var(--red)' }} />
          <i style={{ background: 'var(--yellow)' }} />
          <i style={{ background: 'var(--blue)' }} />
          <i style={{ background: 'var(--green)' }} />
          <i style={{ background: 'var(--yellow)' }} />
          <i style={{ background: 'var(--orange)' }} />
          <i style={{ background: 'var(--yellow)' }} />
          <i style={{ background: 'var(--red)' }} />
          <i style={{ background: 'var(--green)' }} />
        </span>
        Ask Bhavya
      </button>
    );
  }

  return (
    <section
      className="ask-panel"
      role="dialog"
      aria-label="Ask Bhavya"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <header className="ask-head">
        <div>
          <h2>Ask Bhavya</h2>
          <p>AI assistant that answers from the résumé</p>
        </div>
        <button type="button" className="ask-close" onClick={() => setOpen(false)} aria-label="Close chat">
          Close
        </button>
      </header>

      <div className="ask-log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
        {messages.map((m) => (
          <div key={m.id} className={`ask-msg ask-msg--${m.role}${m.error ? ' ask-msg--error' : ''}`}>
            {renderText(m.text)}
          </div>
        ))}

        {loading && (
          <div className="ask-msg ask-msg--assistant ask-typing">
            <span className="sr-only">Typing an answer</span>
            <i aria-hidden="true" />
            <i aria-hidden="true" />
            <i aria-hidden="true" />
          </div>
        )}

        {!hasAsked && !loading && (
          <div className="ask-starters">
            {STARTERS.map((s) => (
              <button key={s} type="button" className="ask-starter" onClick={() => send(s)}>
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <form className="ask-form" onSubmit={onSubmit}>
        <label htmlFor="ask-input" className="sr-only">Your question</label>
        <input
          id="ask-input"
          ref={inputRef}
          type="text"
          value={input}
          maxLength={500}
          autoComplete="off"
          placeholder="Ask about skills, projects, contact…"
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="btn btn-primary" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
      <p className="ask-note">
        Answers can contain mistakes. For anything important, <a href={emailHref}>email Bhavya</a>.
      </p>
    </section>
  );
}
