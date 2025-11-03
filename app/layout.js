import "./globals.css";

export const metadata = {
  title: "Next.js Student Management",
  description: "Simple backend + frontend CRUD with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header
          style={{
            background: "#1677ff",
            color: "white",
            padding: "15px 40px",
            fontWeight: "bold",
          }}
        >
          Next.js Student Management
        </header>
        <main style={{ padding: "20px 40px" }}>{children}</main>
      </body>
    </html>
  );
}
