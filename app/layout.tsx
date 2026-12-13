import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { Navbar } from "@/components/main/navbar";
import { StarsCanvas } from "@/components/main/star-background";
import { siteConfig } from "@/config";
import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#030014",
};

export const metadata: Metadata = siteConfig;

// Person structured data: tells Google this page is the page for this person.
// Facebook URL goes in sameAs once we have the exact profile link.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Puppala Prudhvi Naga Sai",
  alternateName: ["Puppala Prudhvi", "Prudhvi Puppala", "puppalaprudhvinagasai"],
  jobTitle: "Chief Operating Officer",
  worksFor: {
    "@type": "Organization",
    name: "Salow Technologies",
    url: "https://salowtech.com/",
  },
  url: "https://portfolio-prudhvi-teal.vercel.app/",
  image: [
    {
      "@type": "ImageObject",
      url: "https://portfolio-prudhvi-teal.vercel.app/puppala-prudhvi-naga-sai.jpg",
      width: 1193,
      height: 1477,
      caption: "Puppala Prudhvi Naga Sai, Chief Operating Officer at Salow Technologies",
    },
    {
      "@type": "ImageObject",
      url: "https://portfolio-prudhvi-teal.vercel.app/puppala-prudhvi-naga-sai-2.jpg",
      width: 1200,
      height: 1600,
      caption: "Puppala Prudhvi Naga Sai, Chief Operating Officer at Salow Technologies",
    },
  ],
  email: "mailto:puppalaprudhvinagasai@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Machilipatnam",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sri Vasavi Institute of Engineering & Technology",
  },
  sameAs: [
    "https://www.linkedin.com/in/puppala-prudhvi-n-63a48b3a2",
    "https://www.instagram.com/puppala_prudhvi_1015",
    "https://www.facebook.com/salowtechnologies",
    "https://github.com/puppalaprudhvinagasai",
    "https://salowtech.com/",
  ],
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body
        className={cn(
          "bg-[#030014] overflow-y-scroll overflow-x-hidden",
          inter.className
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <StarsCanvas />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
