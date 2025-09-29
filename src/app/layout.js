import "./globals.css";

export const metadata = {
  title: "SOJU AI",
  description: "Welcome to SOJU AI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
