import { Phone, MessageCircle } from "lucide-react";
import { business, whatsappHref } from "@/lib/business";
import Reveal from "./Reveal";

// No-backend booking band (brief §3.8) — tel: + prefilled WhatsApp deep link, no fake submit.
export default function Booking() {
  return (
    <section className="border-t border-line bg-gold-soft/60">
      <div className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-gold">Book a visit</span>
          <h2 className="mt-4 font-display text-3xl font-normal text-ink sm:text-[2.6rem] sm:leading-[1.08]">
            Appointments are recommended
          </h2>
          <p className="mt-4 text-lg text-ink/70">
            Message us to confirm a slot with Dr. Snehalatha. Tell us briefly what&rsquo;s troubling
            your skin and we&rsquo;ll find a suitable time across either of the day&rsquo;s sittings.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <MessageCircle size={17} strokeWidth={2.2} />
              Book on WhatsApp
            </a>
            <a href={business.phoneHref} className="btn-ghost">
              <Phone size={17} strokeWidth={2.2} />
              Call now
            </a>
          </div>

          <p className="mt-6 text-[0.875rem] text-ink/65">
            Consultation {business.consultFee} · follow-up {business.followUpFee} · {business.maxWait}{" "}
            average wait
          </p>
        </Reveal>
      </div>
    </section>
  );
}
