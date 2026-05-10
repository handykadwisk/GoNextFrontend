import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import type { ReactNode } from "react";

const jakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-jakarta",
});

const grotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-grotesk",
});

export const metadata: Metadata = {
    title: "E-Coffee MVP",
    description: "Modern coffee loyalty MVP built with Next.js and Go.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <html lang="en" className="h-full">
            <body className={`${jakarta.variable} ${grotesk.variable} h-full min-h-screen w-full overflow-x-hidden`}>
                {children}
            </body>
        </html>
    );
}
