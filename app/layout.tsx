import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Email Cleanup Auditor – Find GDPR Violations in Your Email Lists",
  description: "Scan your email marketing lists for consent gaps, expired permissions, and compliance risks. Stay GDPR-compliant with actionable reports."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="43e01705-cb2a-4a3d-974c-8a5111724dd5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
