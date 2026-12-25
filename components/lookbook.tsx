export default function LookbookSection() {
  return (
    <div
      className="mx-auto mb-22 mt-14 w-[min(calc(100%-3rem),72rem)] max-[700px]:mb-14 max-[700px]:mt-10 max-[700px]:w-[calc(100%-2rem)]"
      id="lookbook"
    >
      <section aria-label="Lookbook" className="grid grid-cols-2">
        <div className="flex min-w-0 flex-col">
          <div className="aspect-[1.14] bg-[#f5dbe7]" />
          <div className="aspect-[1.14] bg-[#d9d9d9]" />
        </div>
        <div className="flex min-w-0 flex-col">
          <div className="grid grid-cols-2">
            <div className="aspect-square bg-[#d9d9d9]" />
            <div className="aspect-square bg-[#d9d9d9]" />
          </div>
          <div className="aspect-[1.14] bg-[#d9d9d9]" />
        </div>
      </section>
    </div>
  );
}
