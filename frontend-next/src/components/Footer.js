"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { MailIcon, PhoneIcon, PinIcon } from "./icons";

const SOCIAL = [
  {
    name: "Instagram",
    text: "Daily Photos & Updates",
    href: "https://www.instagram.com/ujjain_samachar?igsh=ZjQwbzN2cDJmaW4w",
    icon: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
    hover: "hover:bg-gradient-to-br hover:from-purple-600 hover:via-red-500 hover:to-yellow-400",
  },
  {
    name: "Facebook",
    text: "Community News Coverage",
    href: "https://www.facebook.com/groups/848894228924345/?ref=share&mibextid=NSMWBT",
    icon: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
    hover: "hover:bg-gradient-to-br hover:from-[#1877f2] hover:to-[#4e9cff]",
  },
  {
    name: "YouTube",
    text: "Watch Live Reports",
    href: "https://youtube.com/channel/UCxncO2XhG5hMywhJwIClrLw?si=2lczNeuy0vF0EPCH",
    icon: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
    hover: "hover:bg-gradient-to-br hover:from-[#ff0000] hover:to-[#ff4d4d]",
  },
  {
    name: "WhatsApp Group",
    text: "Join Instant Breaking Updates",
    href: "https://chat.whatsapp.com/FUWFJw3joxNFBKm9kJO0Yg",
    icon: "https://cdn-icons-png.flaticon.com/512/733/733585.png",
    hover: "hover:bg-gradient-to-br hover:from-[#25d366] hover:to-[#1ebe5d]",
  },
];

// Footer dono themes mein dark rakha hai (brand look)
export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-24 overflow-hidden bg-[#0a0a0a] text-white"
    >
      <div className="pointer-events-none absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-brand/30 blur-[90px]" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-[380px] w-[380px] rounded-full bg-brand/20 blur-[90px]" />

      <div className="relative flex flex-col items-center justify-center gap-2 bg-gradient-to-r from-[#8b0000] via-brand to-[#8b0000] px-6 py-5 sm:flex-row sm:gap-5">
        <span className="font-display text-2xl font-black tracking-tight sm:text-3xl">
          Ujjain Samachar
        </span>
        <span className="text-sm text-white/70 sm:border-l sm:border-white/30 sm:pl-5">
          उज्जैन की आवाज़
        </span>
      </div>

      <div className="relative mx-auto grid w-[90%] max-w-7xl gap-12 py-16 lg:grid-cols-3">
        {/* LEFT */}
        <Reveal>
          <div className="flex items-start gap-5">
            <div className="shrink-0 rounded-full bg-gradient-to-br from-brand to-orange-500 p-[3px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async"
                src="/assets/editor.jpeg"
                alt="Editor"
                className="h-24 w-24 rounded-full border-4 border-[#0a0a0a] object-cover"
              />
            </div>
            <div>
              <span className="rounded-full border border-red-400/20 bg-white/5 px-3 py-1.5 text-[11px] font-bold tracking-[0.2em] text-red-400">
                EDITOR IN CHIEF
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
                Vijay Sharma
              </h2>
              <p className="mt-2 text-sm leading-7 text-white/55">
                Leading Ujjain Samachar with fearless journalism, trusted
                reporting and digital-first media innovation.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {[
              { Icon: PhoneIcon, text: "+91 9238056199" },
              { Icon: MailIcon, text: "vijaynayapura221991@gmail.com" },
              {
                Icon: PinIcon,
                text: "27 chand ka kua, Nayapura, Ujjain, Madhya Pradesh",
              },
            ].map(({ Icon, text }) => (
              <motion.div
                key={text}
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.04] p-4 transition-colors hover:border-brand/30 hover:bg-white/[0.07]"
              >
                <Icon size={20} className="shrink-0 text-red-400" />
                <p className="text-sm break-words text-white/75">{text}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>

        {/* CENTER */}
        <Reveal delay={0.1}>
          <h2 className="mb-7 font-display text-3xl font-bold tracking-tight">
            Connect With Us
          </h2>
          <div className="space-y-4">
            {SOCIAL.map((s) => (
              <motion.a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className={`flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.04] p-4 transition-colors duration-300 ${s.hover}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={s.icon} alt="" className="h-12 w-12 rounded-xl" />
                <div>
                  <h3 className="text-lg font-semibold">{s.name}</h3>
                  <p className="text-sm text-white/60">{s.text}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </Reveal>

        {/* RIGHT */}
        <Reveal delay={0.2}>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold tracking-tight">
                Media Office
              </h2>
              <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-bold tracking-wider text-emerald-400">
                ● OPEN
              </span>
            </div>
            <p className="mt-5 text-white/70">Ujjain Samachar Headquarters</p>
            <div className="my-5 h-px bg-white/10" />
            <p className="leading-7 text-white/70">
              27 chand ka kua, Nayapura
              <br />
              Ujjain, Madhya Pradesh
            </p>
            <div className="my-5 h-px bg-white/10" />
            <p className="text-white/70">Mon - Sat • 9AM - 8PM</p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Ujjain map"
                src="https://www.google.com/maps?q=Ujjain,+Madhya+Pradesh&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-44 w-full opacity-90 grayscale invert-[0.92] contrast-[0.9]"
              />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto w-[90%] max-w-7xl border-t border-white/10 py-7 text-center text-sm text-white/40">
        © 2026 Ujjain Samachar Media Network{" "}
        <span className="ml-2 text-red-400">All Rights Reserved</span>
      </div>
    </footer>
  );
}
