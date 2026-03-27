import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeList",
  description: "O lar das tarefas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased min-h-screen bg-background">
        <header className="flex flex-row items-center gap-3 justify-center bg-background/70 border-b border-divider h-24 w-full backdrop-blur-md sticky top-0 z-50">
          <a href="/">
            <div className="flex items-center gap-4">
              <img className="w-24 h-24 object-contain" src="/favicon.ico" alt="HomeList Logo" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight leading-none">HomeList</span>
                <span className="text-xs text-default-500 italic mt-1">O lar das tarefas</span>
              </div>
            </div>
          </a>
        </header>

        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}