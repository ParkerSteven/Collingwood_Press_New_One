import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import UtilityBar from "@/components/layout/UtilityBar";
import { Poppins } from "next/font/google";

import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";

// Fonts
const poppins = Poppins({
    subsets: ["latin"],
    variable: "--font-poppins",
    display: "swap",
    weight: ["400", "500", "600", "700"],
});

export default function SiteLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className={`${poppins.variable} font-sans min-h-screen`}>
            <UtilityBar />
            <Header />
            <div style={{ margin: 0, padding: 0 }}>
                {children}
            </div>
            <Footer />
        </div>
    );
}