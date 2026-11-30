import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["200", "300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: {
    default: "NyayaBrief — AI Intelligence for Indian District Courts",
    template: "%s | NyayaBrief",
  },
  description:
    "Flowing architectural legal intelligence for Indian District Courts. Ingest eCourts PDFs, distill Ratio Decidendi in English, हिन्दी, and Hinglish, and sync 48-hour hearing dockets.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F2B863] text-[#06272B] font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
