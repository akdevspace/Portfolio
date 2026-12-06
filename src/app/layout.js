import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import CustomCursor from "@/components/interface/CustomCursor";
import { SITE_IDENTITY, SITE_URL_OBJECT } from "@/lib/site";

export const metadata = {
  metadataBase: SITE_URL_OBJECT,
  title: {
    default: SITE_IDENTITY.defaultTitle,
    template: SITE_IDENTITY.titleTemplate,
  },
  description: SITE_IDENTITY.defaultDescription,
  applicationName: SITE_IDENTITY.name,
  keywords: [
    "Evolution Archive",
    "Creative Technology",
    "Interactive 3D",
    "WebGL",
    "Three.js",
    "GSAP",
    "Spatial Architecture",
    "Genesis Object",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_IDENTITY.name,
    title: SITE_IDENTITY.defaultTitle,
    description: SITE_IDENTITY.defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_IDENTITY.defaultTitle,
    description: SITE_IDENTITY.defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Navbar />

        <main>{children}</main>

        <footer className="site-footer">
          <span>EVOLUTION ARCHIVE © 2026</span>
          <span>A LIVING RECORD OF BECOMING.</span>
        </footer>

        <CustomCursor />
      </body>
    </html>
  );
}
