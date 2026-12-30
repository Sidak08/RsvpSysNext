import "./globals.css";

export const metadata = {
  title: "Best Seat",
  description: "Find the best seat in the house",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
