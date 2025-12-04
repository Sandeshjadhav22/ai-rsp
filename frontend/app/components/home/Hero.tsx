
import Link from 'next/link';

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">

        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 shadow-sm">
          <div className="flex h-2 w-2 items-center justify-center">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          </div>
          <span className="text-sm font-medium text-gray-700">
            AI-Powered RFP Management
          </span>
        </div>

 
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
          Streamline Your{' '}
          <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent">
            RFP Process
          </span>
        </h1>

      
        <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl">
          Manage vendors, create proposals, and get AI-powered recommendations all
          in one powerful platform. Save time and make better procurement decisions.
        </p>

    
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/rfps"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all hover:bg-gray-800 hover:shadow-xl sm:w-auto"
          >
            Get Started
            <svg
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>

          <Link
            href="/vendors"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-8 py-4 text-base font-semibold text-gray-900 transition-all hover:border-gray-400 hover:bg-gray-50 sm:w-auto"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            View Vendors
          </Link>
        </div>
      </div>
    </section>
  );
}
