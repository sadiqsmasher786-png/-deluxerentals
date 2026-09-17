import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { tools } from "@/lib/site-data";

export function ToolCard({ tool }: { tool: (typeof tools)[number] }) {
  return (
    <Link href={`/tools/${tool.slug}`} className="tool-card group">
      <div className="tool-icon">{tool.icon}</div>
      <div className="mt-10 flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-coral">{tool.label}</p>
          <h3 className="font-display mt-2 text-[23px] font-semibold leading-[1.05] tracking-[-0.04em]">
            {tool.name}
          </h3>
        </div>
        <ArrowUpRight
          size={17}
          className="mt-1 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
      <p className="mt-4 text-sm leading-6 text-ink/55">{tool.description}</p>
    </Link>
  );
}
