import { Link } from "wouter";

const TOKEN = /(\[[^\]]+\]\([^)]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN);

  return (
    <p>
      {parts.map((part, index) => {
        const match = part.match(LINK);
        if (!match) return <span key={index}>{part}</span>;

        const [, label, href] = match;
        if (href.startsWith("http://") || href.startsWith("https://")) {
          return (
            <a key={index} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          );
        }

        return (
          <Link key={index} href={href}>
            {label}
          </Link>
        );
      })}
    </p>
  );
}
