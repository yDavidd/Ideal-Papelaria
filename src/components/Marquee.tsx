import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/** Endless scrolling strip of words, with a button that stops it. */
export function Marquee({ items }: { items: string[] }) {
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="relative border-y border-border bg-primary text-primary-foreground">
      <div className="overflow-hidden py-4 pr-14">
        <div
          className={cn(
            "flex w-max animate-marquee",
            !playing && "[animation-play-state:paused]",
          )}
        >
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center font-display text-lg font-bold tracking-tight uppercase"
            >
              {items.map((item) => (
                <li key={item} className="flex items-center whitespace-nowrap">
                  <span className="px-6">{item}</span>
                  <span className="size-1.5 rounded-full bg-primary-foreground/70" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        aria-label={playing ? "Pausar faixa de produtos" : "Reproduzir faixa de produtos"}
        className="absolute top-1/2 right-3 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-background/30 transition-colors hover:bg-background/50"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </div>
  );
}
