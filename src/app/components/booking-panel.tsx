import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/i18n/content";
import type { Locale } from "@/i18n/locales";
import { BookingEmbed } from "./booking-embed";
import { BookingCta } from "./booking-cta";

const bookingHost = "calendar.google.com";
const bookingUrl = normalizeBookingUrl(process.env.NEXT_PUBLIC_BOOKING_URL);
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "legal@talosai.dev";

// Only an https `calendar.google.com` appointment schedule is embeddable here, because the
// embed depends on Google's `gv=true` booking view. Anything else falls back to the setup
// notice instead of framing an unexpected origin.
// Address-bar links also carry a `/u/<n>/` account segment that redirects to the canonical
// path; strip it so the embed skips a round trip and never depends on the visitor's
// signed-in Google account order.
function normalizeBookingUrl(rawUrl?: string) {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return undefined;

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" || url.hostname !== bookingHost) return undefined;

    url.pathname = url.pathname.replace(/^\/calendar\/u\/\d+\//, "/calendar/");
    return url.toString();
  } catch {
    return undefined;
  }
}

// `gv=true` switches a Google Calendar appointment schedule to its embeddable booking view, and
// `hl` renders that view in the visitor's language rather than the organiser's account default.
function createEmbedUrl(locale: Locale) {
  if (!bookingUrl) return undefined;

  const url = new URL(bookingUrl);
  url.searchParams.set("gv", "true");
  url.searchParams.set("hl", locale);
  return url.toString();
}

export function BookingPanel({ copy, locale }: { copy: Dictionary["cta"]; locale: Locale }) {
  const embedUrl = createEmbedUrl(locale);

  return (
    <div className="booking-layout">
      <div>
        <p className="kicker">{copy.kicker}</p>
        <h2 className="section-title">{copy.title}</h2>
        <p className="mt-6 max-w-lg text-lead text-on-invert/80">{copy.sessionMeta}</p>
        <p className="mt-9 font-medium">Eleftherios Kotsaridis</p>
        <p className="text-sm text-on-invert/70">{copy.founderRole}</p>
        <p className="mt-6 text-sm text-on-invert/80">
          {copy.contactPrompt}{" "}
          <a className="underline underline-offset-4" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
        </p>
      </div>
      <div className="calendar-panel">
        <h3 className="text-h3 font-medium">{copy.bookingTitle}</h3>
        {embedUrl && bookingUrl ? (
          <>
            <BookingEmbed action={copy.embedAction} notice={copy.embedNotice} src={embedUrl} title={copy.bookingTitle} />
            <BookingCta
              className="inline-flex items-center gap-1 text-sm hover:underline"
              event="booking_outbound_click"
              href={bookingUrl}
              locale={locale}
              target="_blank"
            >
              {copy.openCalendar} <ArrowUpRight size={16} aria-hidden />
            </BookingCta>
          </>
        ) : (
          <p>{copy.bookingMissing}</p>
        )}
      </div>
    </div>
  );
}
