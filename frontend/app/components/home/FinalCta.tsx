import Link from 'next/link';

export function FinalCta() {
  return (
    <section className="mx-auto mt-32 max-w-3xl px-6 text-center lg:px-8">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        Ready to transform your RFP process?
      </h2>
      <p className="mt-4 text-lg text-gray-600">
        Join modern procurement teams using our platform to streamline vendor
        management and make better decisions.
      </p>
      <div className="mt-10 mb-20">
        <Link
          href="/rfps"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all hover:bg-gray-800 hover:shadow-xl"
        >
          Start Managing RFPs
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
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
