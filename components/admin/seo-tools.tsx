import { countWords } from "@/lib/text";

import styles from "./admin.module.css";

type Level = "good" | "warn" | "bad";

function lengthLevel(length: number, min: number, max: number): Level {
  if (length === 0) return "bad";
  if (length < min || length > max) return "warn";
  return "good";
}

export function CharCounter({ max, min, value }: { max: number; min: number; value: string }) {
  const level = lengthLevel(value.length, min, max);
  const className = level === "good" ? styles.counterGood : level === "warn" ? styles.counterWarn : styles.counterBad;
  return (
    <span className={`${styles.counter} ${className}`} title={`Recommended ${min}–${max} characters`}>
      {value.length}/{max}
    </span>
  );
}

/** Google-style search result preview. */
export function SerpPreview({ description, title, url }: { description: string; title: string; url: string }) {
  return (
    <div aria-label="Google search preview" className={styles.serp}>
      <span className={styles.serpUrl}>{url.replace(/^https?:\/\//, "").replace(/\//g, " › ")}</span>
      <span className={styles.serpTitle}>{title || "Page title"}</span>
      <span className={styles.serpDescription}>
        {description || "Add a meta description to control the text Google shows below your title."}
      </span>
    </div>
  );
}

export function SeoScore({ score }: { score: number }) {
  const color = score >= 75 ? "#30a46c" : score >= 50 ? "#f5a524" : "#e5484d";
  return (
    <span className={styles.score}>
      <span
        className={styles.scoreRing}
        style={{ border: `0.25rem solid ${color}`, color }}
        title="SEO score"
      >
        {score}
      </span>
    </span>
  );
}

type AnalyzeInput = {
  title: string;
  description: string;
  slug: string;
  content: string;
  focusKeyword: string;
  coverAlt: string;
};

export function analyzeSeo(input: AnalyzeInput) {
  const keyword = input.focusKeyword.trim().toLowerCase();
  const content = input.content.toLowerCase();
  const words = countWords(input.content);
  const firstParagraph = content.split(/\n\s*\n/).find((block) => block.trim() && !block.trim().startsWith("#")) ?? "";
  const keywordSlug = keyword.replace(/\s+/g, "-");

  const checks: { label: string; level: Level }[] = [
    {
      label: `SEO title is ${input.title.length} characters (aim for 30–60).`,
      level: lengthLevel(input.title.length, 30, 60),
    },
    {
      label: `Meta description is ${input.description.length} characters (aim for 120–160).`,
      level: lengthLevel(input.description.length, 120, 160),
    },
    {
      label: `Content has ${words} words${words < 600 ? " — aim for 600+ for better rankings" : ""}.`,
      level: words >= 600 ? "good" : words >= 300 ? "warn" : "bad",
    },
    {
      label: /^##\s/m.test(input.content) ? "Content uses subheadings (##)." : "Add subheadings (##) to structure the article.",
      level: /^##\s/m.test(input.content) ? "good" : "warn",
    },
    {
      label: /\]\(\/(?!\/)/.test(input.content)
        ? "Content links to other pages on your site."
        : "Add at least one internal link, e.g. to a service page.",
      level: /\]\(\/(?!\/)/.test(input.content) ? "good" : "warn",
    },
    {
      label: input.coverAlt ? "Cover image has alt text." : "Add alt text to the cover image.",
      level: input.coverAlt ? "good" : "warn",
    },
  ];

  if (!keyword) {
    checks.unshift({ label: "Set a focus keyword to get keyword checks.", level: "warn" });
  } else {
    checks.unshift(
      {
        label: input.title.toLowerCase().includes(keyword) ? "Focus keyword appears in the SEO title." : "Add the focus keyword to the SEO title.",
        level: input.title.toLowerCase().includes(keyword) ? "good" : "bad",
      },
      {
        label: input.description.toLowerCase().includes(keyword)
          ? "Focus keyword appears in the meta description."
          : "Add the focus keyword to the meta description.",
        level: input.description.toLowerCase().includes(keyword) ? "good" : "bad",
      },
      {
        label: input.slug.includes(keywordSlug) ? "Focus keyword appears in the URL." : "Include the focus keyword in the URL slug.",
        level: input.slug.includes(keywordSlug) ? "good" : "warn",
      },
      {
        label: firstParagraph.includes(keyword)
          ? "Focus keyword appears in the first paragraph."
          : "Use the focus keyword in the first paragraph.",
        level: firstParagraph.includes(keyword) ? "good" : "warn",
      },
    );
  }

  const points = checks.reduce((total, check) => total + (check.level === "good" ? 1 : check.level === "warn" ? 0.5 : 0), 0);
  const score = Math.round((points / checks.length) * 100);

  return { checks, score };
}
