
export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      <div role="status" className="mb-8">
        <h1 className="text-2xl font-bold text-white">
          Memuat data serial...
        </h1>

        <p className="mt-2 text-slate-400">
          Sedang mengambil data dari TVmaze API.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">

        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse overflow-hidden rounded-2xl border border-slate-700 bg-slate-900"
          >
            <div className="aspect-[2/3] bg-slate-800" />

            <div className="space-y-3 p-4">
              <div className="h-4 w-3/4 rounded bg-slate-700" />
              <div className="h-3 w-1/2 rounded bg-slate-700" />
            </div>
          </div>
        ))}

      </div>

    </main>
  );
}
