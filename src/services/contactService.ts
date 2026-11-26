export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactSubmitResult =
  | { status: "sent" }
  | { status: "unconfigured"; mailtoUrl: string }
  | { status: "error"; error: string };

/**
 * Set VITE_CONTACT_ENDPOINT in `.env` (e.g. FastAPI `/api/contact`, Formspree, or Web3Forms)
 * to enable direct backend/email submission without a mail client.
 */
const CONTACT_ENDPOINT =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || "";

export function buildMailtoUrl(
  recipientEmail: string,
  payload: ContactFormPayload
): string {
  const body = `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`;
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(
    payload.subject
  )}&body=${encodeURIComponent(body)}`;
}

export async function submitContactForm(
  payload: ContactFormPayload,
  recipientEmail: string
): Promise<ContactSubmitResult> {
  if (!CONTACT_ENDPOINT) {
    return {
      status: "unconfigured",
      mailtoUrl: buildMailtoUrl(recipientEmail, payload),
    };
  }

  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        status: "error",
        error: `Request failed with status ${response.status}. Please try again or email directly.`,
      };
    }

    return { status: "sent" };
  } catch (err) {
    return {
      status: "error",
      error:
        err instanceof Error
          ? err.message
          : "Network error while sending message.",
    };
  }
}
