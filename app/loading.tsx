export default function Loading() {
  return (
    <section className="pb-section pt-[calc(var(--header-h)+3rem)]">
      <div className="container">
        <div className="skeleton h-4 w-32" />
        <div className="skeleton mt-4 h-16 w-3/4" />
        <div className="skeleton mt-4 h-6 w-2/3" />
        <div className="skeleton mt-12 h-64 w-full" />
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="skeleton h-40 w-full" />
          <div className="skeleton h-40 w-full" />
          <div className="skeleton h-40 w-full" />
        </div>
      </div>
    </section>
  );
}
