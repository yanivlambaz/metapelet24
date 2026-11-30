import { REVIEWS, type ReviewItem } from "@/lib/cro/settings";

function Stars({ rating }: { rating: number }) {
  const filled = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span aria-label={`${filled} מתוך 5`} className="text-[14px] tracking-tight text-[#F4B400]">
      {"★★★★★".slice(0, filled)}
      <span className="text-(--nc-line)">{"★★★★★".slice(filled)}</span>
    </span>
  );
}

/** Google-style review cards. Renders nothing until real reviews exist. */
export function Reviews({ items = REVIEWS }: { items?: ReviewItem[] }) {
  const reviews = items.filter((item) => item.name && item.text && item.sourceUrl && item.rating > 0);
  if (reviews.length === 0) return null;

  return (
    <section aria-label="ביקורות" className="mx-auto max-w-[1240px] px-5 py-8 lg:px-8">
      {/* TODO: לאשר נוסח */}
      <h2 className="text-[22px] font-bold lg:text-[28px]">מה משפחות כתבו</h2>
      <ul className="mt-4 grid gap-3 lg:grid-cols-3">
        {reviews.map((review) => (
          <li key={`${review.name}-${review.date}`}>
            <a
              href={review.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full border border-(--nc-line) bg-white p-4 hover:border-(--nc-teal)"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="text-[15px] font-bold">{review.name}</span>
                <span className="text-[11px] font-semibold text-(--nc-muted)">Google</span>
              </span>
              <span className="mt-1 flex items-center gap-2">
                <Stars rating={review.rating} />
                <span className="text-[12px] text-(--nc-muted)">{review.date}</span>
              </span>
              <span className="mt-2 block text-[14px] leading-relaxed text-(--nc-muted)">{review.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
