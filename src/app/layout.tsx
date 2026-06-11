import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'Noyd - Quantum-Resistant Enterprise Encryption',
  description: 'Secure critical infrastructure, financial institutions, and government data with Noyd\'s advanced post-quantum hybrid encryption service.',
  keywords: ["quantum-resistant, encryption, cybersecurity, enterprise security, FinTech, government security, NIST compliance, ML-KEM, X25519"],
  openGraph: {
    "title": "Noyd: Future-Proofing Enterprise Security",
    "description": "Protect your critical assets from quantum threats with Noyd's advanced hybrid encryption solutions.",
    "url": "/",
    "siteName": "Noyd",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-vector/gradient-metaverse-concept-facebook-template_23-2149430487.jpg",
        "alt": "Quantum-Resistant Security"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Noyd: Quantum Security for Enterprises",
    "description": "Advanced encryption to protect critical infrastructure, neobanks, and government agencies.",
    "images": [
      "http://img.b2bpic.net/free-vector/gradient-metaverse-concept-facebook-template_23-2149430487.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};


const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
