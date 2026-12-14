import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { INSIGHTS_ARTICLES } from "@/config/site-content";

interface InsightArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: InsightArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({
  params,
}: InsightArticlePageProps) {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="bg-white pt-32 pb-20 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] transition-colors hover:text-[#2563EB]"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Back to All Insights</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#2563EB]">
            <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{article.category}</span>
          </span>
          <span className="font-mono text-xs text-[#64748B]">
            {article.publishedLabel} &bull; {article.readTime}
          </span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#081B45] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
          {article.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-[#64748B]">
          {article.excerpt}
        </p>

        {/* Key Takeaways Box */}
        <div className="mt-8 rounded-3xl border border-[#DBEAFE] bg-[#F5F8FF]/75 p-6 sm:p-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
            Key Takeaways
          </h2>
          <ul className="mt-4 space-y-3 text-sm sm:text-base text-[#081B45]">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Article Sections */}
        <div className="mt-10 space-y-9 border-t border-[#F1F5F9] pt-9">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold text-[#081B45]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-[#334155]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-3xl border border-[#081B45] bg-[#081B45] p-8 text-white sm:p-10">
          <h2 className="font-display text-2xl font-bold">
            Applying These Principles to Your Platform?
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#CBD5E1]">
            Speak directly with the Infinity Rise team about architecting and
            delivering your next intelligent software initiative.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/contact#enquiry-form" withArrow>
              Start Your Journey
            </Button>
            <Button href="/services" variant="outline-dark">
              Explore Services
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
