"use client";

import { motion } from "framer-motion";
import { useApi } from "@/lib/useApi";
import LazyImage from "./LazyImage";
import Tilt from "./Tilt";
import SectionTitle from "./SectionTitle";
import { CakeIcon, PhoneIcon, PinIcon } from "./icons";
import { EmptyBox, ErrorBox } from "./StateViews";

export default function TeamSection() {
  const { data, loading, error, reload } = useApi("/team");
  const team = Array.isArray(data) ? data : [];

  return (
    <section id="team" className="relative z-10 scroll-mt-32 pb-24">
      <SectionTitle
        label="OUR JOURNALISTS"
        title="Meet Our Team"
        subtitle="Passionate reporters, editors and media professionals bringing real stories from Ujjain to the world."
      />

      <div className="mx-auto w-[92%] max-w-7xl">
        {loading && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-96 animate-pulse rounded-3xl bg-surface-2" />
            ))}
          </div>
        )}
        {!loading && error && <ErrorBox onRetry={reload} text="Team load nahi ho paayi." />}
        {!loading && !error && team.length === 0 && <EmptyBox text="Abhi koi team member nahi hai." />}

        {!loading && !error && team.length > 0 && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Tilt key={m.id ?? i}>
              <motion.article
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -12 }}
                className="group card relative overflow-hidden p-8 text-center transition-shadow duration-300 hover:shadow-hover"
              >
                <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand to-orange-500" />
                <span className="pointer-events-none absolute -right-16 -bottom-16 h-44 w-44 rounded-full bg-brand/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />

                <div className="mx-auto h-40 w-40 overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-orange-500 p-1 shadow-lg shadow-brand/30 transition-transform duration-500 group-hover:scale-105">
                  <LazyImage
                    src={m.image}
                    alt={m.name}
                    widths={[200, 400]}
                    fallbackWidth={400}
                    sizes="160px"
                    wrapperClassName="rounded-[1.25rem] border-4 border-surface"
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">
                  {m.name}
                </h3>
                <span className="mt-3 inline-block rounded-full border border-brand/20 bg-brand/10 px-5 py-1.5 text-xs font-bold tracking-wide text-brand uppercase">
                  {m.position}
                </span>
                <p className="mt-5 text-sm leading-7 whitespace-pre-line text-muted">
                  {m.description}
                </p>

                <div className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm font-medium">
                  <p className="flex items-center justify-center gap-2">
                    <PhoneIcon size={15} className="text-brand" /> {m.contact}
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <CakeIcon size={15} className="text-brand" /> {m.dob}
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <PinIcon size={15} className="shrink-0 text-brand" /> {m.address}
                  </p>
                </div>
              </motion.article>
              </Tilt>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
