"use client";

import { FormEvent, KeyboardEvent, useMemo, useState } from "react";
import generateResponse from "@/lib/responseGenerator";

type ConversationEntry = {
  role: "customer" | "agent";
  content: string;
};

export default function SupportConsole() {
  const [customerInput, setCustomerInput] = useState("");
  const [conversation, setConversation] = useState<ConversationEntry[]>([]);
  const [draftError, setDraftError] = useState("");

  const lastResponse = useMemo(
    () => conversation.filter((entry) => entry.role === "agent").slice(-1)[0]?.content ?? "",
    [conversation]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    triggerResponse();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      triggerResponse();
    }
  };

  const triggerResponse = () => {
    if (!customerInput.trim()) {
      setDraftError("Please enter a customer message.");
      return;
    }

    setDraftError("");

    const agentAnswer = generateResponse(customerInput);
    setConversation((prev) => [
      ...prev,
      { role: "customer", content: customerInput.trim() },
      { role: "agent", content: agentAnswer }
    ]);
    setCustomerInput("");
  };

  const handleReset = () => {
    setConversation([]);
    setCustomerInput("");
    setDraftError("");
  };

  return (
    <main className="page">
      <section className="panel">
        <header>
          <div>
            <h1>Customer Support Agent Console</h1>
            <p>Generate first-response messages that match our support playbook.</p>
          </div>
          <button type="button" className="reset" onClick={handleReset}>
            New Conversation
          </button>
        </header>
        <form onSubmit={handleSubmit} className="composer">
          <label htmlFor="customer-input">Customer message</label>
          <textarea
            id="customer-input"
            value={customerInput}
            onChange={(event) => setCustomerInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Paste or type the customer message here..."
            rows={6}
          />
          {draftError ? <p className="error">{draftError}</p> : null}
          <div className="actions">
            <span className="hint">Press Cmd/Ctrl + Enter to generate</span>
            <button type="submit" className="primary">
              Generate response
            </button>
          </div>
        </form>
      </section>

      <section className="panel conversation">
        <header>
          <h2>Conversation preview</h2>
          <p>Messages are structured with empathy, explanation, actions, and a confirmation question.</p>
        </header>
        {conversation.length === 0 ? (
          <div className="empty-state">
            <p>No messages yet. Enter a customer request to get started.</p>
          </div>
        ) : (
          <ul>
            {conversation.map((entry, index) => (
              <li key={`${entry.role}-${index}`} className={entry.role}>
                <span className="badge">{entry.role === "customer" ? "Customer" : "Agent"}</span>
                <pre>{entry.content}</pre>
              </li>
            ))}
          </ul>
        )}
      </section>

      <aside className="panel insights">
        <h2>Response checklist</h2>
        <ul>
          <li>Follow the empathy → explanation → action → confirmation structure.</li>
          <li>Escalate automatically when payments, security, or legal flags appear.</li>
          <li>Stay friendly, calm, and solution-focused without sounding robotic.</li>
          <li>Remind customers not to share passwords or card numbers when needed.</li>
        </ul>
        {lastResponse ? (
          <div className="preview">
            <h3>Latest agent reply</h3>
            <pre>{lastResponse}</pre>
          </div>
        ) : null}
      </aside>
    </main>
  );
}
