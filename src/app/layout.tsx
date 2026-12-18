import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://karthik-portfolio-rosy.vercel.app"),
  title: "Karthik C M | B.Tech CSE · Software, Mobile & AI Developer",
  description:
    "Personal portfolio of Karthik C M — B.Tech CSE student at Sapthagiri NPS University (9.0 CGPA) building AI-driven web & mobile applications, Placement AI, KAURA, and full-stack cloud systems.",
  keywords: [
    "Karthik C M",
    "Karthik Achar",
    "Sapthagiri NPS University",
    "KAURA Hub",
    "Placement AI",
    "Bengaluru Software Engineer",
    "AI Developer",
  ],
  authors: [{ name: "Karthik C M" }],
  openGraph: {
    type: "website",
    title: "Karthik C M | Software, Mobile & AI Developer",
    description:
      "B.Tech CSE (9.0 CGPA) at Sapthagiri NPS University. Building AI-driven applications, RESTful APIs, and full-stack web platforms.",
    images: ["/profile.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthik C M | Software, Mobile & AI Developer",
    description:
      "B.Tech CSE student & AI/App Developer building full-stack web and mobile platforms.",
    images: ["/profile.jpg"],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('karthik-theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased transition-colors duration-200 dark:bg-[#060913] dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
