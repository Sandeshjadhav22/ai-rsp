export function Stats() {
  return (
    <section className="mx-auto mt-32 max-w-6xl px-6 lg:px-8">
      <div className="rounded-3xl border border-gray-200 bg-white p-12 shadow-xl">
        <div className="grid gap-12 sm:grid-cols-3">
          <Stat value="10x" label="Faster RFP Processing" />
          <Stat value="95%" label="Time Saved on Admin" />
          <Stat value="100%" label="Organized Procurement" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-5xl font-bold text-gray-900">{value}</div>
      <div className="mt-2 text-sm font-medium text-gray-600">{label}</div>
    </div>
  );
}
