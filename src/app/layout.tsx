import type { Metadata } from "next";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { business, fullAddress, roleLine, worlds } from "@/lib/business";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const description =
  "Nila Skin Hair & Laser Centre in Selaiyur, Chennai — a doctor-led skin clinic led by Dr. Snehalatha (DDVL, MBBS), 21 years as Dermatologist, Cosmetologist & Venereologist. Medical dermatology for acne, infections, vitiligo & eczema, plus laser hair removal, anti-ageing, HydraFacial & peels. 4.6★, 725 reviews.";

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default:
      "Nila Skin Hair & Laser Centre — Dr. Snehalatha, Dermatologist in Selaiyur, Chennai",
    template: "%s · Nila Skin",
  },
  description,
  keywords: [
    "Nila Skin Hair & Laser Centre",
    "Dr. Snehalatha dermatologist",
    "lady dermatologist Selaiyur Chennai",
    "skin clinic Selaiyur Chennai",
    "laser hair removal Chennai",
    "acne scar treatment Chennai",
    "HydraFacial chemical peel Chennai",
    "cosmetologist Selaiyur",
  ],
  authors: [{ name: business.doctor }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: business.url,
    siteName: business.name,
    title: "Nila Skin Hair & Laser Centre — Skin you'll feel at home in",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Nila Skin Hair & Laser Centre — Selaiyur, Chennai",
    description,
  },
  robots: { index: true, follow: true },
};

const allServices = [
  ...worlds.skin.cards.flatMap((c) => c.items),
  ...worlds.aesthetics.cards.flatMap((c) => c.items),
];

const address = {
  "@type": "PostalAddress",
  streetAddress: `${business.address.line1}, ${business.address.line2}`,
  addressLocality: business.address.city,
  addressRegion: business.address.region,
  postalCode: business.address.postalCode,
  addressCountry: business.address.country,
};

const openingHours = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "11:00",
    closes: "13:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "17:30",
    closes: "20:30",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${business.url}/#clinic`,
  name: business.name,
  description,
  url: business.url,
  telephone: business.phone,
  image: `${business.url}/images/clinic-exterior.jpg`,
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Credit Card, Debit Card, Google Pay, Paytm",
  address,
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.geo.latitude,
    longitude: business.geo.longitude,
  },
  openingHoursSpecification: openingHours,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating,
    reviewCount: business.reviewCount,
    bestRating: "5",
  },
  medicalSpecialty: ["Dermatology", "PlasticSurgery"],
  availableService: allServices.map((name) => ({
    "@type": "MedicalProcedure",
    name,
  })),
  physician: {
    "@type": "Physician",
    name: business.doctor,
    medicalSpecialty: "Dermatology",
    description: `${business.qualifications}. ${roleLine}. ${business.experienceYears} years of experience.`,
    telephone: business.phone,
    address,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${instrument.variable} ${hanken.variable} bg-canvas font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
