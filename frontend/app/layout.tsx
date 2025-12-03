import { ReactNode } from 'react';
import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'AI RFP Manager',
};


type RootLayoutProps = {
  children: ReactNode;
};


export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <div className="min-h-screen flex flex-col">
          <header className="border-b bg-white/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <Link href="/rfps" className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-xs font-semibold text-white shadow">
                  RFP
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    AI RFP Manager
                  </p>
                  <p className="text-xs text-slate-500">
                    Create, send & evaluate proposals
                  </p>
                </div>
              </Link>

              <nav className="flex gap-4 text-sm">
                <Link
                  href="/rfps"
                  className="text-slate-700 hover:text-indigo-600"
                >
                  RFPs
                </Link>
                <Link
                  href="/rfps/new"
                  className="text-slate-700 hover:text-indigo-600"
                >
                  New RFP
                </Link>
                <Link
                  href="/vendors"
                  className="text-slate-700 hover:text-indigo-600"
                >
                  Vendors
                </Link>
              </nav>
            </div>
          </header>

          <main className="flex-1">
            <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
