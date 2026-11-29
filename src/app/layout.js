import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kafe-kayna.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CAFE KAYNA — Specialty Coffee, Artisanal Matcha & All-Day Kitchen",
    template: "%s | CAFE KAYNA",
  },
  description:
    "Discover CAFE KAYNA—small-batch specialty coffee, ceremonial matcha, freshly baked pastries, and all-day plates. Scan your table QR code to order straight to your table.",
  keywords: [
    "CAFE KAYNA",
    "specialty coffee",
    "artisan cafe",
    "ceremonial matcha",
    "cold brew",
    "QR table ordering",
    "roastery and kitchen",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "CAFE KAYNA",
    title: "CAFE KAYNA — Specialty Coffee & All-Day Kitchen",
    description:
      "Small-batch coffee, ceremonial matcha, French viennoiserie, and all-day plates crafted fresh to order.",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "CAFE KAYNA Brand Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CAFE KAYNA — Specialty Coffee & All-Day Kitchen",
    description:
      "Scan your table QR code to explore the CAFE KAYNA menu and order directly to your table.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

const cafeJsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "CAFE KAYNA",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  servesCuisine: ["Specialty Coffee", "Matcha", "Bakery", "All-Day Cafe"],
  priceRange: "₹₹",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "22:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "08:00",
      closes: "23:30",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-[var(--brand-bg)] text-[var(--brand-primary)] font-sans antialiased selection:bg-[var(--brand-accent)] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
