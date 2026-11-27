import { Box, Scale, Tag } from "lucide-react";

const ITEMS = [
  { index: "01", icon: Tag, title: "Sourced direct", body: "No middleman markup" },
  { index: "02", icon: Scale, title: "Priced fair", body: "What it costs, plus an honest margin" },
  { index: "03", icon: Box, title: "Stock you can see", body: "Live counts, honest status" },
] as const;

export function TrustBar() {
  return (
    <section className="border-y border-line bg-bg1/50">
      <div className="mx-auto w-full max-w-[1180px] px-5 py-12">
        <div className="mb-10 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-low">
            <span className="mr-3 text-volt-text">02</span>Why Voltra
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-hi">
            Never out of stock, never marked up
          </h2>
          <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-6 text-ink-mid">
            The three promises behind every order we ship.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {ITEMS.map((item) => (
            <div key={item.index} className="rounded-xl border border-line bg-bg1 p-6">
              <div className="flex items-center justify-between gap-4">
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-volt/10 text-volt-text"
                >
                  <item.icon className="size-4" />
                </span>
                <p className="font-mono text-[10px] text-volt-text">{item.index}</p>
              </div>
              <h3 className="mt-4 font-display text-base font-bold tracking-tight text-ink-hi">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-6 text-ink-mid">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
