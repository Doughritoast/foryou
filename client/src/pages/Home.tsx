import { useState } from "react";
import { LockKeyhole, Mail, RotateCcw, Send } from "lucide-react";
import { toast } from "sonner";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";

type Choice = "yes" | "maybe" | "no";

const choices: { value: Choice; label: string; emoji: string }[] = [
  { value: "yes", label: "I feel it too", emoji: "♡" },
  { value: "maybe", label: "Let me think", emoji: "…" },
  { value: "no", label: "Thank you for telling me", emoji: "✦" },
];

const choiceLabels: Record<Choice, string> = { yes: "I feel it too", maybe: "Hmm let me think", no: "Thank you for telling me! :>" };

export default function Home() {
  const [activePage, setActivePage] = useState<0 | 1 | 2>(0);
  const [opened, setOpened] = useState(false);
  const [read, setRead] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [message, setMessage] = useState("");
  const [wantsReply] = useState(true);
  const [showInbox, setShowInbox] = useState(false);
  const [ownerMode, setOwnerMode] = useState(false);
  const currentUser = trpc.auth.me.useQuery();
  const submit = trpc.confession.submit.useMutation();
  const inbox = trpc.confession.inbox.useQuery(undefined, { enabled: ownerMode && showInbox });

  const goToPage = (nextPage: 0 | 1 | 2) => {
    setActivePage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitResponse = async () => {
    if (!choice) { toast.error("Choose a response first."); return; }
    try {
      await submit.mutateAsync({ choice, message: message.trim() || undefined, wantsReply });
      toast.success("Your note was tucked away safely.");
    } catch {
      toast.error("We couldn't save that just now. Please try again.");
    }
  };

  const ownerLogin = () => {
    setOwnerMode(true);
    setShowInbox(true);
    if (!inbox.data) startLogin();
  };

  return (
    <main className="site-shell">
      <header className="topbar">
      <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); setOpened(false); setRead(false); goToPage(0); }}><span className="brand-mark">✳</span><span>dear note</span></a>
        <button className="quiet-button" onClick={ownerLogin}><LockKeyhole size={15} /> Owner inbox</button>
      </header>

      <section className="page hero" id="top" hidden={activePage !== 0}>
        <div className="hero-copy">
          <p className="eyebrow"><span /> a little note for you</p>
          <h1>For my favorite<br /><em>person 💙</em></h1>
          {currentUser.data?.role === "admin" && <p className="owner-status">No answer yet. <span>(Only you see this line.)</span></p>}
          <p className="lede">A quiet bouquet, a custom note, and one honest question.</p>
        </div>
        <div className="hero-art" aria-label="The blue bouquet from the note">
          <button className={`reference-bouquet ${opened ? "is-opened" : ""}`} onClick={() => { setOpened(true); goToPage(1); setTimeout(() => setRead(true), 700); }} aria-label="Tap the bouquet to open the note">
            <svg viewBox="0 0 240 270" width="320" aria-hidden="true">
              <defs><ellipse id="e" cy="-18" rx="12" ry="18" /><g id="r"><use href="#e" /><use href="#e" transform="rotate(60)" /><use href="#e" transform="rotate(120)" /><use href="#e" transform="rotate(180)" /><use href="#e" transform="rotate(240)" /><use href="#e" transform="rotate(300)" /></g><g id="f"><use href="#r" fill="currentColor" stroke="#fff" strokeWidth="1.5" /><use href="#r" fill="#cfe0ff" transform="rotate(30) scale(.55)" /><circle r="7" fill="#ffe58a" /></g></defs>
              <g className="sway"><g fill="#4fa37c"><ellipse cx="45" cy="125" rx="32" ry="11" transform="rotate(30 45 125)" /><ellipse cx="195" cy="125" rx="32" ry="11" transform="rotate(-30 195 125)" /><ellipse cx="80" cy="45" rx="11" ry="28" transform="rotate(-35 80 45)" /><ellipse cx="162" cy="45" rx="11" ry="28" transform="rotate(35 162 45)" /></g>
                <path d="M65 80L130 220M120 55V220M175 80L110 220M92 118L125 220M148 118L115 220" stroke="#3f8f6b" strokeWidth="5" />
                <use href="#f" x="65" y="80" color="#4a7fe0" /><use href="#f" x="175" y="80" color="#3b66c9" /><use href="#f" x="120" y="48" color="#7fa8ff" /><use href="#f" x="92" y="118" color="#2f55b5" /><use href="#f" x="148" y="118" color="#6c9bf0" />
                <g fill="#fff"><circle cx="120" cy="98" r="5" /><circle cx="40" cy="105" r="4" /><circle cx="202" cy="108" r="4" /><circle cx="145" cy="22" r="4" /><circle cx="95" cy="18" r="3" /></g></g>
              <path d="M50 135L120 175L190 135L135 260H105Z" fill="#a9c6f7" />
              <path d="M120 232C80 205 80 250 120 232C160 205 160 250 120 232L100 268M120 232L140 268" fill="none" stroke="#2f55b5" strokeWidth="6" strokeLinecap="round" />
              <g className="heart" fill="#4a7fe0" fontSize="22"><text x="18" y="70">♥</text><text x="208" y="55">♥</text><text x="200" y="205">♥</text></g>
              <g transform="rotate(-6 120 185)"><rect x="72" y="160" width="96" height="54" rx="4" fill="#fff" stroke="#17358f" strokeWidth="2" /><text x="120" y="193" textAnchor="middle" fontSize="22" fill="#17358f">tap me ♥</text></g>
            </svg>
          </button>
        </div>
      </section>

      <section className={`page note-section ${opened ? "is-open" : ""}`} id="note" hidden={activePage !== 1}>
        <div className="section-kicker">02 / a note from the heart</div>
        <div className={`paper-card ${read ? "paper-visible" : ""}`}>
          <div className="paper-pin">✳</div>
          <p className="paper-date">where it all started</p>
          <h2>Hi, PRETTY CRUSH! :&gt;</h2>
          <p>I wanted to write this simply, because I just wanted to let you know that I really appreciate the conversations, the shared laughs when watching anime/movie or playing with owo or sa mga kalokohan, and the way an ordinary day feels lighter when you are in it. PS. Torpe lang talaga ako HAHAHAHAHAHAHA.</p>
          <p>And somewhere along the way, you became the person I look for first. This note is my small and honest way of saying it.</p>
          <p className="highlight-line">I LIKE YOUUUU more than a friend.</p>
          <div className="signature">— someone who hopes this makes you smile <span>♡</span></div>
          <button className="page-next" onClick={() => goToPage(2)}>Continue to your turn <span>→</span></button>
        </div>
      </section>

      <section className="page response-section" id="reply" hidden={activePage !== 2}>
        <div className="response-intro"><div className="section-kicker">03 / your turn</div></div>
        <div className="response-card">
          <div className="choice-grid">{choices.map(item => <button key={item.value} className={`choice ${choice === item.value ? "selected" : ""}`} onClick={() => setChoice(item.value)}><span>{item.emoji}</span>{item.label}</button>)}</div>
          <label className="thoughts-field">Your thoughts <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Write a little something…" rows={4} maxLength={2000} /></label>
          <button className="send-button" onClick={submitResponse} disabled={submit.isPending}><Send size={16} /> {submit.isPending ? "Saving…" : "Save my answer"}</button>
          <p className="peek-note">Psst… your answer gets saved so I can peek at it, whehehe</p>
        </div>
      </section>

      <section className={`inbox-panel ${showInbox ? "visible" : ""}`}>
        <div className="inbox-head"><div><p className="section-kicker">owner view</p><h2>Your little inbox</h2></div><button onClick={() => setShowInbox(false)} aria-label="Close inbox">×</button></div>
        {!inbox.data ? <div className="inbox-empty"><Mail size={23} /><p>Sign in as the page owner to see saved replies.</p><button className="outline-button" onClick={ownerLogin}>Sign in to view</button></div> : inbox.data.length === 0 ? <div className="inbox-empty"><Mail size={23} /><p>No answers yet. Give them time.</p></div> : <div className="inbox-list">{inbox.data.map(reply => <article key={reply.id}><div className="reply-top"><strong>{reply.senderName || "Anonymous"}</strong><span>{new Date(reply.createdAt).toLocaleDateString()}</span></div><p className="reply-choice">{choiceLabels[reply.choice as Choice]} {reply.wantsReply ? "· open to a reply" : ""}</p>{reply.message && <p className="reply-message">“{reply.message}”</p>}</article>)}</div>}
      </section>

      <footer className="page page-footer" hidden={activePage !== 2}><span>made with a little courage</span><span>dear note <span className="footer-heart">♡</span></span><button onClick={() => { setOpened(false); setRead(false); goToPage(0); }}><RotateCcw size={13} /> start over</button></footer>
    </main>
  );
}
