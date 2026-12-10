"use client";

import { useId, useState } from "react";

// A leader's bio. Paragraphs are split on blank lines: the first always shows, so every card
// stays about the same height; any further paragraphs open with "See more" (client).
export default function LeaderBio({ bio }: { bio: string }) {
  const [open, setOpen] = useState(false);
  const moreId = useId();
  const [first, ...rest] = bio.split(/\n\s*\n/);

  return (
    <div className="flex flex-col gap-3">
      <p className="type-body-s text-muted-foreground">{first}</p>
      {rest.length > 0 && (
        <>
          <div id={moreId} hidden={!open} className="flex flex-col gap-3">
            {rest.map((para) => (
              <p key={para} className="type-body-s text-muted-foreground">
                {para}
              </p>
            ))}
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={moreId}
            onClick={() => setOpen((v) => !v)}
            className="type-nav-link self-start text-primary transition-colors hover:text-foreground"
          >
            {open ? "See less" : "See more"}
          </button>
        </>
      )}
    </div>
  );
}
