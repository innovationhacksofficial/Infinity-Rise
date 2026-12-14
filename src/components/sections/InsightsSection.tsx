import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { INSIGHTS_ARTICLES } from "@/config/site-content";

export function InsightsSection() {
  const previewArticles = INSIGHTS_ARTICLES.slice(0, 3);

  return (
    <section
      id="insights"
      className="relative scroll-mt-24 border-y border-[#DBEAFE]/70 bg-[#F5F8FF]/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Blog & Insights"
            title="Perspectives on Engineering, AI & Digital Strategy"
            description="Field notes and architectural playbooks from the Infinity Rise engineering and design teams."
          />
          <Link
            href="/insights"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-5 py-2.5 text-sm font-semibold text-[#081B45] transition-all hover:border-[#2563EB]/45 hover:text-[#2563EB]"
          >
            <span>Read All Insights</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {previewArticles.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.06}>
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-[#DBEAFE] bg-white p-7 shadow-[0_10px_30px_-16px_rgba(8,27,69,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:shadow-[0_22px_44px_-20px_rgba(37,99,235,0.2)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F8FF] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#2563EB]">
                      <BookOpen aria-hidden="true" className="h-3 w-3" />
                      <span>{article.category}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B]">
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#081B45] transition-colors group-hover:text-[#2563EB]">
                    <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#081B45] transition-colors group-hover:text-[#2563EB]"
                  >
                    <span>Read Playbook</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
