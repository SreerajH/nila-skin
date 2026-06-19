import { MapPin, Phone, Clock, MessageCircle, CreditCard, Accessibility } from "lucide-react";
import {
  accessTags,
  business,
  hours,
  paymentTags,
  whatsappHref,
} from "@/lib/business";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Visit() {
  return (
    <section id="visit" className="scroll-mt-20 border-t border-line bg-plum-soft/40">
      <div className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="Visit the clinic"
          title="Where to find Nila Skin"
          intro="Open every day in two sittings. An appointment means less waiting — and note the afternoon break so you don't arrive in the gap."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left — details */}
          <Reveal>
            <div className="space-y-8">
              {/* address */}
              <div className="flex gap-4">
                <MapPin size={20} strokeWidth={1.8} className="mt-1 shrink-0 text-gold" aria-hidden />
                <div>
                  <h3 className="label text-[0.6875rem] text-ink/65">Address</h3>
                  <p className="mt-1.5 text-ink/80">
                    {business.address.line1}
                    <br />
                    {business.address.line2}
                    <br />
                    {business.address.city}, {business.address.region} {business.address.postalCode}
                  </p>
                  <p className="mt-1 text-[0.875rem] text-plum">{business.address.landmark}</p>
                </div>
              </div>

              {/* hours — note the break clearly */}
              <div className="flex gap-4">
                <Clock size={20} strokeWidth={1.8} className="mt-1 shrink-0 text-gold" aria-hidden />
                <div className="w-full">
                  <h3 className="label text-[0.6875rem] text-ink/65">Hours</h3>
                  <table className="mt-2 w-full max-w-sm">
                    <tbody className="text-[0.9375rem]">
                      {hours.map((row) => (
                        <tr key={row.label} className="border-b border-line/70 last:border-0">
                          <td className="py-2 pr-4 font-medium text-ink/60">{row.label}</td>
                          <td className="py-2 text-right text-ink">{row.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-2 text-[0.8125rem] text-plum">
                    Closed 1:00–5:30 PM between sittings.
                  </p>
                </div>
              </div>

              {/* contact */}
              <div className="flex gap-4">
                <Phone size={20} strokeWidth={1.8} className="mt-1 shrink-0 text-gold" aria-hidden />
                <div>
                  <h3 className="label text-[0.6875rem] text-ink/65">Contact</h3>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <a href={business.phoneHref} className="btn-ghost text-sm">
                      <Phone size={15} strokeWidth={2.2} />
                      {business.phone}
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold text-sm"
                    >
                      <MessageCircle size={15} strokeWidth={2.2} />
                      Book on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* tags */}
              <div className="space-y-4 border-t border-line pt-6">
                <div>
                  <div className="flex items-center gap-2 label text-[0.6875rem] text-ink/65">
                    <CreditCard size={15} strokeWidth={1.8} className="text-plum" aria-hidden />
                    Payments
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {paymentTags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line bg-white px-3 py-1 text-[0.8125rem] text-ink/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-[0.8125rem] text-ink/55">No in-clinic pharmacy.</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 label text-[0.6875rem] text-ink/65">
                    <Accessibility size={15} strokeWidth={1.8} className="text-plum" aria-hidden />
                    Access
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {accessTags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line bg-white px-3 py-1 text-[0.8125rem] text-ink/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — map */}
          <Reveal delay={0.08}>
            <div className="card overflow-hidden">
              <iframe
                src={business.mapEmbed}
                title={`Map to ${business.name}, ${business.address.city}`}
                width="600"
                height="450"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full lg:h-full"
                style={{ border: 0 }}
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
