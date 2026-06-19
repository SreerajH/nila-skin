import { business, fullAddress, roleLine } from "@/lib/business";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* brand */}
          <div>
            <span className="font-display text-2xl text-ink">Nila</span>
            <p className="mt-1 font-display text-base italic text-plum">{business.nameTamil}</p>
            <p className="mt-4 max-w-xs text-sm text-ink/70">
              {business.doctor} · {business.qualifications}
              <br />
              {roleLine}
            </p>
          </div>

          {/* visit */}
          <div className="text-[0.875rem] text-ink/65">
            <h3 className="label text-[0.6875rem] text-ink/70">Visit</h3>
            <p className="mt-3">{fullAddress}</p>
            <p className="mt-1 text-plum">{business.address.landmark}</p>
            <p className="mt-3">Mon–Sun · 11a–1p &amp; 5:30p–8:30p</p>
          </div>

          {/* contact */}
          <div className="text-[0.875rem] text-ink/65">
            <h3 className="label text-[0.6875rem] text-ink/70">Contact</h3>
            <p className="mt-3">
              <a href={business.phoneHref} className="hover:text-plum">
                {business.phone}
              </a>
            </p>
            <p className="mt-3">Cards · Google Pay · Paytm</p>
            <p className="mt-1">Consultation {business.consultFee}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-[0.8125rem] text-ink/60 sm:flex-row sm:items-center">
          <span>
            © {year} {business.name}. All rights reserved.
          </span>
          <span>Selaiyur, Chennai 600073</span>
        </div>
      </div>
    </footer>
  );
}
