import type { FontId } from "../schema.js";
import { FONT_IMPORTS } from "./fonts.js";

/**
 * app/layout.tsx varies only in which next/font/google function it loads
 * (the chosen font). Everything else (ThemeProvider, Navbar, Footer,
 * metadata sourced from siteConfig) is identical across every generated
 * project, so this is generated rather than hand-templated with EJS.
 */
export function renderLayoutTsx(font: FontId): string {
  const spec = FONT_IMPORTS[font];
  const weightArg = spec.weights ? `\n  weight: ${spec.weights},` : "";

  return `import type { Metadata } from "next";
import { ${spec.importName} } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/sections/navbar/Navbar";
import { Footer } from "@/components/sections/footer/Footer";
import { siteConfig } from "@/content/site.config";
import "./globals.css";

const font = ${spec.importName}({
  subsets: ["latin"],${weightArg}
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.businessName,
  description: siteConfig.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={\`\${font.variable} font-sans antialiased\`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
`;
}
