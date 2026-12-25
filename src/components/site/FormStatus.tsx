import { Arrow } from "./icons";
import { contact } from "@/content/site";

export function SubmitButton({ busy, children }: { busy: boolean; children: string }) {
  return (
    <button type="submit" className="btn" disabled={busy} data-testid="button-submit">
      {busy ? "Sending…" : children}<Arrow />
    </button>
  );
}

/** Shown when sending fails. The mail link carries the message, so nothing typed is lost. */
export function SendFailed({ subject, message }: { subject: string; message: string }) {
  const href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  return (
    <p className="form-fail full" role="alert">
      Your message was not sent. Try again, or <a href={href}>email it to {contact.email}</a>.
    </p>
  );
}

export function Sent({ title, text, action, onAction }: { title: string; text: string; action: string; onAction: () => void }) {
  return (
    <div className="sent" role="status">
      <h2 className="title">{title}</h2>
      <p>{text}</p>
      <button type="button" className="btn" onClick={onAction}>{action}</button>
    </div>
  );
}
