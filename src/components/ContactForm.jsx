import { useState } from "react";
import { BriefcaseBusiness, CodeXml, UsersRound, MessageCircle, Send, LoaderCircle } from "lucide-react";
import { contactEnabled, sendContact } from "../sendContact";

const topics = {
  "Job or internship": "What’s the role, and what would I work on?",
  "Freelance project": "What would you like to build, and when do you need it?",
  Collaboration: "What’s your idea, and how could we work together?",
  "General question": "What would you like to know?",
};

const options = [
  ["Job or internship", "Hiring", BriefcaseBusiness],
  ["Freelance project", "Freelance", CodeXml],
  ["Collaboration", "Collaboration", UsersRound],
  ["General question", "Other", MessageCircle],
];

export default function ContactForm() {
  const [topic, setTopic] = useState("");
  const [length, setLength] = useState(0);
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const sending = status === "sending";

  function edit(event) {
    const key = event.target.name;
    if (key === "message") setLength(event.target.value.length);
    if (errors[key]) setErrors({ ...errors, [key]: null });
    if (!sending) setStatus("idle");
  }

  async function submit(event) {
    event.preventDefault();
    if (sending || !contactEnabled) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const issues = {};
    if (!topic) issues.topic = "Choose a topic.";
    if (!data.name.trim()) issues.name = "Enter your name.";
    if (!data.email || !form.elements.email.validity.valid) {
      issues.email = "Enter a valid email address.";
    }
    if (data.profile && (!form.elements.profile.validity.valid || !/^https?:\/\//i.test(data.profile))) {
      issues.profile = "Include the full link starting with https:// or http://.";
    }
    if (!data.message.trim()) issues.message = "Write a message before sending.";
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      const invalid = form.elements[first];
      (first === "topic" ? invalid[0] : invalid).focus();
      return;
    }

    setStatus("sending");
    try {
      const result = await sendContact(data);
      if (result === "sent") {
        form.reset();
        setTopic("");
        setLength(0);
      }
      setStatus(result);
    } catch {
      setStatus("failed");
    }
  }

  function field(name) {
    return {
      id: `contact-${name}`,
      name,
      className: "contact-input",
      required: true,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
    };
  }

  function hint(name) {
    return errors[name] && (
      <p role="alert" id={`${name}-error`} className="mt-2 text-sm text-rose-300">
        {errors[name]}
      </p>
    );
  }

  return (
    <form
      id="contact-form"
      className="message-panel"
      aria-label="Contact Sourav"
      method="post"
      noValidate
      onSubmit={submit}
      onChange={edit}
    >
      <div>
        <fieldset disabled={sending || !contactEnabled} className="message-fields">
          <fieldset className="field-wide">
            <legend>What’s this about?</legend>
            <div className="topic-options">
              {options.map(option => {
                const [value, title, Icon] = option;
                return (
                  <label key={value}>
                    <input type="radio" name="topic" value={value} checked={topic === value} required
                      onChange={() => setTopic(value)}
                      aria-invalid={Boolean(errors.topic)} aria-describedby={errors.topic ? "topic-error" : undefined} />
                    <Icon size={17} aria-hidden="true" />{title}
                  </label>
                );
              })}
            </div>
            {hint("topic")}
          </fieldset>
          <div>
            <label htmlFor="contact-name">Your name</label>
            <input {...field("name")} autoComplete="name" maxLength={100} placeholder="Alex Morgan" />
            {hint("name")}
          </div>
          <div>
            <label htmlFor="contact-email">Email address</label>
            <input {...field("email")} type="email" autoComplete="email" spellCheck={false}
              maxLength={254} placeholder="alex@example.com" />
            {hint("email")}
          </div>
          <div>
            <label htmlFor="contact-company">Company <small>(optional)</small></label>
            <input id="contact-company" name="company" className="contact-input" autoComplete="organization"
              maxLength={120} placeholder="Company or team" />
          </div>
          <div>
            <label htmlFor="contact-profile">LinkedIn or website <small>(optional)</small></label>
            <input {...field("profile")} required={false} type="url" autoComplete="url"
              spellCheck={false} maxLength={1000} placeholder="https://example.com" />
            {hint("profile")}
          </div>
          <div className="field-wide">
            <label htmlFor="contact-message">Message <small className="message-length">{length} / 4000</small></label>
            <textarea {...field("message")} rows={4} maxLength={4000}
              placeholder={topics[topic] ?? "Tell me what you have in mind…"} />
            {hint("message")}
          </div>
          <input className="hidden" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="action primary-action field-wide" disabled={sending || !contactEnabled}>
            {sending ? "Sending…" : "Send message"}
            {sending ? <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" size={18} />
              : <Send aria-hidden="true" size={18} />}
          </button>
        </fieldset>
        <p role="status" className="mt-3 text-center text-sm text-emerald-300 empty:mt-0">
          {sending && "Sending your message…"}
          {status === "sent" && "Message sent. Thanks for reaching out!"}
        </p>
        {(!contactEnabled || status === "failed" || status === "pending") && (
          <p role="alert" className="mt-3 text-sm text-rose-300">
            {!contactEnabled && "Email is temporarily unavailable. Please "}
            {status === "pending" && "Email delivery is awaiting activation. Your draft is still here. For now, please "}
            {status === "failed" && "We couldn’t confirm your message was sent. Please try again or "}
            <a className="underline" href="https://www.linkedin.com/in/sourav-singh-92852a363/">
              contact me on LinkedIn
            </a>.
          </p>
        )}
      </div>
    </form>
  );
}
