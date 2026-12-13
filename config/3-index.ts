import type { Metadata } from "next";

export const siteConfig: Metadata = {
  metadataBase: new URL("https://portfolio-prudhvi-teal.vercel.app"),
  title: {
    default: "Puppala Prudhvi Naga Sai - COO at Salow Technologies",
    template: "%s | Puppala Prudhvi Naga Sai",
  },
  description:
    "Puppala Prudhvi Naga Sai is Chief Operating Officer at Salow Technologies, building websites, mobile apps, ERP, CRM and AI tools for growing businesses. Full-stack developer working on Salow OS and Salow IDE.",
  keywords: [
    "Puppala Prudhvi Naga Sai",
    "Puppala Prudhvi",
    "Prudhvi Puppala",
    "puppalaprudhvinagasai",
    "Prudhvi Salow Technologies",
    "COO Salow Technologies",
    "Chief Operating Officer Salow Technologies",
    "Salow Technologies",
    "Salow OS",
    "Salow IDE",
    "full-stack developer",
    "React developer",
    "Node.js developer",
  ] as Array<string>,
  authors: {
    name: "Puppala Prudhvi Naga Sai",
    url: "https://portfolio-prudhvi-teal.vercel.app",
  },
  creator: "Puppala Prudhvi Naga Sai",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: "https://portfolio-prudhvi-teal.vercel.app/",
    siteName: "Puppala Prudhvi Naga Sai",
    title: "Puppala Prudhvi Naga Sai - COO at Salow Technologies",
    description:
      "Chief Operating Officer at Salow Technologies. Full-stack developer building Salow OS and Salow IDE.",
    firstName: "Puppala Prudhvi",
    lastName: "Naga Sai",
    images: [
      {
        url: "/puppala-prudhvi-naga-sai.jpg",
        width: 1193,
        height: 1477,
        alt: "Puppala Prudhvi Naga Sai, Chief Operating Officer at Salow Technologies",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Puppala Prudhvi Naga Sai - COO at Salow Technologies",
    description:
      "Chief Operating Officer at Salow Technologies. Full-stack developer building Salow OS and Salow IDE.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Second deploy: add this once Search Console gives the HTML-tag token for the
  // URL-prefix property, then redeploy and click Verify.
  // verification: { google: "<token from Search Console>" },
} as const;
