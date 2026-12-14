import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center bg-white px-4 pt-28 pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-70"
      />
      <div className="relative mx-auto max-w-xl text-center">
        <span className="inline-flex rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-4 py-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#2563EB]">
          404 &bull; Route Not Found
        </span>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.03em] text-[#081B45] sm:text-5xl">
          This Path Leads Beyond Our Map
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#64748B]">
          The page you requested may have moved or does not exist. Explore our
          core services or return to the Infinity Rise homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Button href="/" withArrow>
            Return Home
          </Button>
          <Button href="/services" variant="secondary">
            Explore Services
          </Button>
          <Button href="/contact" variant="ghost">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
