import type { Metadata } from "next";
import "./globals.css";
import { Icon } from "@iconify/react";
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
        <header className="flex flex-row items-center justify-between px-6 bg-background/70 border-b border-divider h-24 w-full backdrop-blur-md sticky top-0 z-50">
          <a href="/" className="hover:opacity-80 transition-opacity">
            <div className="flex items-center gap-4">
              <img className="size-24 object-contain" src="/favicon.ico" alt="HomeList Logo" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight">HomeList</span>
                <span className="text-xs text-default-500 italic leading-none">O lar das tarefas</span>
              </div>
            </div>
          </a>

          <div className="flex items-center gap-6">
            <a href="https://github.com/MathiasTAR" target="_blank" className="text-default-500 hover:text-foreground transition-colors">
              <Icon icon="octicon:mark-github-24" width="24" />
            </a>
          </div>
        </header>

        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}