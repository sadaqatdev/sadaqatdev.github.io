import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://sadaqathussain.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sadaqat Hussain | Senior Software Engineer - Mobile, AI & Edge ML",
    template: "%s | Sadaqat Hussain",
  },
  description:
    "Senior Software Engineer with six years of experience across mobile, backend and applied machine learning. Apps with 5M+ downloads, internet banking in three countries, and on-device AI for real-time perception.",
  keywords: [
    "Sadaqat Hussain",
    "Senior Software Engineer",
    "Software Engineer Pakistan",
    "Flutter Developer",
    "Mobile App Developer",
    "Python Developer",
    "Machine Learning Engineer",
    "On-Device ML",
    "Edge AI",
    "Computer Vision",
    "PyTorch",
    "TensorFlow Lite",
    "Fintech Developer",
    "Android Developer",
    "iOS Developer",
    "Remote Software Engineer",
  ],
  authors: [{ name: "Sadaqat Hussain", url: siteUrl }],
  creator: "Sadaqat Hussain",
  publisher: "Sadaqat Hussain",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Sadaqat Hussain | Senior Software Engineer - Mobile, AI & Edge ML",
    description:
      "Senior Software Engineer with six years of experience across mobile, backend and applied machine learning. Apps with 5M+ downloads, internet banking in three countries, and on-device AI for real-time perception.",
    url: siteUrl,
    siteName: "Sadaqat Hussain - Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sadaqat Hussain - Senior Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sadaqat Hussain | Senior Software Engineer",
    description:
      "Six years across mobile, backend and applied ML. 5M+ downloads, banking in three countries, on-device AI.",
    images: ["/og-image.png"],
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
  verification: {
    // Add your Google Search Console verification code here
    // google: "your-verification-code",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sadaqat Hussain",
  url: siteUrl,
  jobTitle: "Senior Software Engineer",
  description:
    "Senior Software Engineer with six years of experience across mobile, backend and applied machine learning. Apps with 5M+ downloads, internet banking in three countries, and on-device AI for real-time perception.",
  email: "sadaqathunzai@gmail.com",
  telephone: "+923495304657",
  address: {
    "@type": "PostalAddress",
    addressCountry: "PK",
  },
  sameAs: [
    "https://github.com/sadaqatdev",
    "https://www.linkedin.com/in/sadaqat-h-264b3018a/",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Karakoram International University",
  },
  knowsAbout: [
    "Software Engineering",
    "Flutter",
    "Dart",
    "Python",
    "Machine Learning",
    "On-Device ML",
    "Computer Vision",
    "Edge Intelligence",
    "Embedded Systems",
    "Fintech",
    "Firebase",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
