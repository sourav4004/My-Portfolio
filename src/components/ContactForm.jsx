import { useState } from "react";
import { contactEnabled, sendContact } from "../sendContact";

const topics = {
  "Job or internship": "What’s the role, and what would I work on?",
  "Freelance project": "What would you like to build, and when do you need it?",
  Collaboration: "What’s your idea, and how could we work together?",
  "General question": "What would you like to know?",
};

const control = "block min-h-12 w-full min-w-0 scroll-mt-28 rounded-lg border border-zinc-600 bg-[#181821] px-3 py-3 text-base text-zinc-100 placeholder:text-zinc-400 hover:border-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 aria-invalid:border-rose-400";
const label = "mb-2 block font-mono text-sm text-emerald-300";

export default function ContactForm() {
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const sending = status === "sending";

  function edit(event) {
    const key = event.target.name;
    if (errors[key]) setErrors({ ...errors, [key]: null });
    if (!sending) setStatus("idle");
  }

  async function submit(event) {
    event.preventDefault();
    if (sending || !contactEnabled) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const issues = {};
    if (!data.name.trim()) issues.name = "Enter your name.";
    if (!data.email || !form.elements.email.validity.valid) {
      issues.email = "Enter a valid email address.";
    }
    if (!topic) issues.topic = "Choose a topic.";
    if (data.profile && (!form.elements.profile.validity.valid || !/^https?:\/\//i.test(data.profile))) {
      issues.profile = "Include the full link starting with https:// or http://.";
    }
    if (!data.message.trim()) issues.message = "Write a message before sending.";
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      form.elements[first].focus();
      return;
    }

    setStatus("sending");
    try {
      const result = await sendContact(data);
      if (result === "sent") {
        form.reset();
        setTopic("");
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
      className: control,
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
      className="terminal-window min-w-0 scroll-mt-28 overflow-hidden rounded-2xl [color-scheme:dark]"
      aria-label="Contact Sourav"
      method="post"
      noValidate
      onSubmit={submit}
      onChange={edit}
    >
      <div className="terminal-header flex items-center gap-3 px-5 py-4">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-red-400" />
          <span className="size-2.5 rounded-full bg-amber-300" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
        </span>
        <span className="font-mono text-xs text-zinc-300">send_message.js</span>
      </div>

      <div className="p-5 sm:p-7">
        <fieldset disabled={sending || !contactEnabled} className="grid min-w-0 gap-x-4 gap-y-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label className={label} htmlFor="contact-name">Your name</label>
            <input {...field("name")} autoComplete="name" maxLength={100} placeholder="Alex Morgan" />
            {hint("name")}
          </div>
          <div className="min-w-0">
            <label className={label} htmlFor="contact-email">Email address</label>
            <input {...field("email")} type="email" autoComplete="email" spellCheck={false}
              maxLength={254} placeholder="alex@example.com" />
            {hint("email")}
          </div>
          <div className="min-w-0">
            <label className={label} htmlFor="contact-topic">Topic</label>
            <select {...field("topic")} value={topic} onChange={e => setTopic(e.target.value)}>
              <option disabled value="">Choose a topic</option>
              {Object.keys(topics).map(item => <option key={item}>{item}</option>)}
            </select>
            {hint("topic")}
          </div>
          <div className="min-w-0">
            <label className={label} htmlFor="contact-company">
              Company <span className="text-xs text-zinc-400">(optional)</span>
            </label>
            <input id="contact-company" name="company" className={control} autoComplete="organization"
              maxLength={120} placeholder="Company or team" />
          </div>
          <div className="min-w-0 sm:col-span-2">
            <label className={label} htmlFor="contact-profile">
              LinkedIn or website <span className="text-xs text-zinc-400">(optional)</span>
            </label>
            <input {...field("profile")} required={false} type="url" autoComplete="url"
              spellCheck={false} maxLength={1000} placeholder="https://www.linkedin.com/in/alex" />
            {hint("profile")}
          </div>
          <div className="min-w-0 sm:col-span-2">
            <label className={label} htmlFor="contact-message">Message</label>
            <textarea {...field("message")} rows={4} maxLength={4000}
              placeholder={topics[topic] ?? "Tell me what you have in mind…"} />
            {hint("message")}
          </div>
          <input className="hidden" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="flex min-h-13 cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-3 font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 active:bg-emerald-500 disabled:cursor-wait disabled:opacity-70 sm:col-span-2">
            {sending ? "Sending…" : "Send message"}
            {sending ? (
              <span aria-hidden="true" className="size-4 rounded-full border-2 border-black border-t-transparent motion-safe:animate-spin" />
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 3 3 10l8 3 3 8 7-18ZM11 13 21 3" />
              </svg>
            )}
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
