import "./globals.css";

export const metadata = {
  title: "Cuaca Real-Time",
  description: "Aplikasi informasi cuaca real-time dengan peta interaktif, prakiraan cuaca, dan kualitas udara.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
