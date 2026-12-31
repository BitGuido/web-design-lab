import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "./(public)/components/theme/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Virtual Cars | By Tito Becerra",
  description:
    "Encontrá tu próximo vehículo en Virtual Cars. Atención personalizada y contacto directo con Tito Becerra en Jujuy.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#151613",
};

const themeScript = `
  (function () {
    try {
      var savedTheme = localStorage.getItem("vc-theme");
      var theme = savedTheme === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
    } catch {
      document.documentElement.dataset.theme = "light";
    }
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}