import PageTransition from "../components/PageTransition";
import SiteChrome from "../components/SiteChrome";
import "./globals.css";

export const metadata = {
  title: {
    default: "Dr. Mathias Dworschak",
    template: "%s — Dr. Mathias Dworschak",
  },
  description: "Bilder von Dr. Mathias Dworschak.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  themeColor: "#f3f2ee",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>
        <SiteChrome>
          <PageTransition>{children}</PageTransition>
        </SiteChrome>
      </body>
    </html>
  );
}
