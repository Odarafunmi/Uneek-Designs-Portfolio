import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { site, waLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Web — coming soon",
  description:
    "The web projects page is being rebuilt. Sites and interfaces designed and built by Uneek Designs are on the way.",
  robots: { index: false, follow: true },
};

/**
 * The web portfolio is not published yet. The page stays in the navigation so the
 * route never dead-ends, but it reads as a deliberate holding page: no project
 * cards, no dead links, and a way to start a conversation in the meantime.
 */
export default function WebPage() {
  return (
    <>
      <PageHeader
        eyebrow="Coming soon"
        title={
          <>
            This page is
            <br />
            <span className="text-muted">under construction.</span>
          </>
        }
        copy="The web projects are being rebuilt for this site — screenshots, builds and the thinking behind them. It lands soon. Until then, the work below the fold and a message on WhatsApp are the fastest routes."
      />

      <section className="section-tight">
        <div className="shell">
          <Reveal>
            <div className="card relative overflow-hidden p-8 md:p-12">
              <div
                className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(70%_100%_at_15%_0%,rgba(238,3,3,0.14),transparent_70%)]"
                aria-hidden
              />

              <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div className="max-w-xl">
                  <p className="eyebrow">In the workshop</p>
                  <h2 className="h2 mt-4 max-w-[22ch]">
                    Websites are still being built. Just not showing here yet.
                  </h2>
                  <p className="mt-5 text-[14.5px] leading-relaxed text-muted">
                    Design and code come from the same desk — mobile-first,
                    WhatsApp-friendly, tested on the connection people actually have. If
                    you need a site now, that conversation can start today.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={waLink(
                      `Hello ${site.owner}, I'd like to talk about a website build.`,
                    )}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-primary"
                  >
                    Ask about a build
                    <ArrowUpRight size={16} />
                  </a>
                  <Link href="/work" className="btn btn-outline">
                    See the design work
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 text-center text-[13px] text-muted">
              Looking for something specific?{" "}
              <Link
                href="/contact"
                className="font-medium text-ink underline decoration-red underline-offset-4"
              >
                Say hello
              </Link>{" "}
              and I&apos;ll tell you what&apos;s live.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
