import "./globals.css";

export const metadata = {
  title: "Global Career Strategy",
  description: "Tailored relocation guide for an IIT Delhi CS graduate with design skills."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
