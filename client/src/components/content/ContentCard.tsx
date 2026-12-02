import Image from "next/image";
import { Link } from "wouter";
import { contentPath, type ContentItem } from "@/lib/site-data";

export function ContentCard({
  item,
  compact = false,
}: {
  item: ContentItem;
  compact?: boolean;
}) {
  return (
    <Link
      href={contentPath(item)}
      className={`content-card group ${compact ? "grid grid-cols-[110px_1fr] gap-4" : ""}`}
    >
      <div
        className={`relative overflow-hidden rounded-[14px] ${compact ? "h-[94px]" : "h-52 w-full"}`}
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes={compact ? "110px" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover"
        />
      </div>
      <div className={compact ? "pt-0.5" : "pt-5"}>
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/45">
          <span>{item.kind}</span>
          <span className="h-1 w-1 rounded-full bg-coral" />
          <span>{item.readTime}</span>
        </div>
        <h3
          className={`font-display mt-3 font-semibold leading-[1.1] tracking-[-0.04em] transition-colors group-hover:text-coral ${compact ? "text-[20px]" : "text-[26px]"}`}
        >
          {item.title}
        </h3>
        {!compact && (
          <p className="mt-3 text-sm leading-6 text-ink/60">{item.excerpt}</p>
        )}
        <p className="mt-4 text-xs text-ink/45">{item.date}</p>
      </div>
    </Link>
  );
}
