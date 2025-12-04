import Link from 'next/link';

export function StackFooter() {
  return (
    <section className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-sm text-gray-600">
            Built with Next.js, Tailwind CSS, and MongoDB
          </p>
          <div className="flex gap-6">
            <Link
              href="/rfps"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              RFPs
            </Link>
            <Link
              href="/vendors"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              Vendors
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
