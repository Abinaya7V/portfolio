import { SITE_CONTENT } from "@/lib/content";

interface WordmarkProps {
  inverted?: boolean;
  onClick?: () => void;
}

export default function Wordmark({ inverted = false, onClick }: WordmarkProps) {
  return (
    <a
      href="#"
      onClick={onClick}
      aria-label="Abinaya, home"
      className={`inline-block font-brand font-normal text-3xl md:text-4xl leading-none tracking-normal overflow-visible pl-1 py-0.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 ${
        inverted
          ? "text-white focus-visible:ring-ice"
          : "text-ink focus-visible:ring-ink"
      }`}
    >
      {SITE_CONTENT.brand.wordmark}
      <span className={inverted ? "text-[#8FB3C4]" : "text-slate"}>.</span>
    </a>
  );
}
