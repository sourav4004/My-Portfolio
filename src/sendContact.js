// FormSubmit's public action ID can be embedded in static builds.
const recipient = (import.meta.env.VITE_FORMSUBMIT_ID ?? "219f40eb504726a0652768f8cc96aa33").trim();
export const contactEnabled = Boolean(recipient);

export async function sendContact({ name, email, topic, company, profile, message, _honey }) {
  if (!recipient || _honey) throw new Error("Submission unavailable");
  const sender = [name.trim(), company.trim()].filter(Boolean).join(" · ");

  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify({
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      "LinkedIn or website": profile.trim() || undefined,
      topic,
      message: message.trim(),
      _subject: `Portfolio — ${topic} from ${sender}`,
      _template: "table",
      _honey,
    }),
  });

  if (!response.ok) throw new Error("Submission failed");
  const result = await response.json();
  if (/needs activation|confirm your email/i.test(result.message)) return "pending";
  if (String(result.success) !== "true") throw new Error("Submission unconfirmed");
  return "sent";
}
