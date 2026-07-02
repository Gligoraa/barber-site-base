"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock3,
  Instagram,
  Phone,
  Scissors,
  Sparkles,
  Star
} from "lucide-react";
import { salonData } from "@/config/salon-data";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

export default function HomePage() {
  return (
    <main className="relative overflow-x-hidden pb-28">
      <div className="floating-orb left-[-8rem] top-20 h-56 w-56 bg-[#f2d3cb]" />
      <div className="floating-orb right-[-5rem] top-[26rem] h-48 w-48 bg-[#eed7b7]" />
      <div className="floating-orb bottom-[18rem] left-[12%] h-40 w-40 bg-[#d7e2d1]" />

      <header className="sticky top-0 z-40 border-b border-white/40 bg-[rgba(255,248,244,0.72)] backdrop-blur-xl">
        <div className="section-shell flex min-h-[76px] items-center justify-between gap-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#a8616e,#e7c290)] text-white shadow-glow">
              <Scissors className="h-5 w-5" />
            </span>
            <div>
              <p className="font-serif text-2xl tracking-[-0.05em] text-[#4e3740]">
                Danijela
              </p>
              <p className="-mt-1 text-[0.68rem] uppercase tracking-[0.28em] text-[#8a6872]">
                Hair Studio
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#6f5661] md:flex">
            <a href="#usluge" className="transition hover:text-[#a8616e]">
              Usluge
            </a>
            <a href="#iskustvo" className="transition hover:text-[#a8616e]">
              Iskustvo
            </a>
            <a href="#galerija" className="transition hover:text-[#a8616e]">
              Galerija
            </a>
            <a href="#kontakt" className="transition hover:text-[#a8616e]">
              Kontakt
            </a>
          </nav>

          <a
            href={`tel:${salonData.phoneLink}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#d7b3b1] bg-white/80 px-5 py-3 text-sm font-bold text-[#5f3a46] transition hover:-translate-y-0.5 hover:bg-white"
          >
            <Phone className="h-4 w-4" />
            {salonData.phoneDisplay}
          </a>
        </div>
      </header>

      <section id="top" className="section-shell relative pt-10 md:pt-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]"
        >
          <motion.div variants={fadeUp} className="relative py-6 md:py-12">
            <span className="section-label">{salonData.hero.eyebrow}</span>
            <h1 className="mt-6 font-serif text-[clamp(3.4rem,9vw,7.4rem)] leading-[0.9] tracking-[-0.06em] text-[#3d2b34]">
              {salonData.hero.titleTop}
              <br />
              <span className="accent-gradient">{salonData.hero.titleAccent}</span>
              <span className="text-[#8d6670]">,</span>
              <br />
              <span className="text-[#6f4f58]">{salonData.hero.titleBottom}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#5c4c54] md:text-lg">
              {salonData.hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={`tel:${salonData.phoneLink}`}
                className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#5f3a46] px-7 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5 hover:bg-[#724754]"
              >
                Nazovi za termin
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={salonData.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-[#ceb0af] bg-white/75 px-7 text-sm font-bold uppercase tracking-[0.18em] text-[#5f3a46] transition hover:-translate-y-0.5 hover:bg-white"
              >
                Instagram
                <Instagram className="h-4 w-4" />
              </a>
            </div>

            <motion.div
              variants={stagger}
              className="mt-10 grid gap-4 sm:grid-cols-3"
            >
              {salonData.stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  className="glass-card rounded-[28px] px-5 py-5"
                >
                  <p className="font-serif text-3xl tracking-[-0.04em] text-[#52353f]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#755d67]">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp} className="relative">
            <div className="absolute -left-5 top-10 hidden rounded-[26px] bg-white/70 px-5 py-4 shadow-glow md:block">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9a6a73]">
                Rezervacije
              </p>
              <p className="mt-2 text-sm leading-6 text-[#5f3a46]">
                Bez forme, bez čekanja.
                <br />
                Samo brz poziv i dogovor termina.
              </p>
            </div>

            <div className="glass-card relative overflow-hidden rounded-[36px] p-3 shadow-glow">
              <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),transparent)]" />
              <div className="relative grid gap-3">
                <div className="relative overflow-hidden rounded-[28px]">
                  <Image
                    src={salonData.gallery[0].src}
                    alt={salonData.gallery[0].alt}
                    width={960}
                    height={1100}
                    className="h-[440px] w-full object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(60,34,44,0.04),rgba(60,34,44,0.34))]" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[28px] bg-[#fff7f1] p-5">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#f0d1d0] text-[#7b4b54]">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <p className="font-serif text-3xl tracking-[-0.04em] text-[#4a3038]">
                      Sjaj koji izgleda prirodno
                    </p>
                    <p className="mt-3 text-sm leading-6 text-[#6f5962]">
                      Boje, pramenovi i styling u tonu koji djeluje elegantno, meko i nosivo.
                    </p>
                  </div>

                  <div className="rounded-[28px] bg-[#fffdfa] p-5 soft-outline">
                    <div className="mb-5 flex items-center gap-3">
                      <Clock3 className="h-5 w-5 text-[#a8616e]" />
                      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8a6470]">
                        Radno vrijeme
                      </p>
                    </div>
                    <div className="space-y-3">
                      {salonData.hours.map((entry) => (
                        <div
                          key={entry.day}
                          className="flex items-center justify-between gap-4 border-b border-[#f1dfdc] pb-3 text-sm text-[#5f3a46] last:border-none last:pb-0"
                        >
                          <span>{entry.day}</span>
                          <span className="font-semibold">{entry.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section id="usluge" className="section-shell pt-24 md:pt-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <span className="section-label">Usluge</span>
            <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="section-title">Njega koja izgleda luksuzno, ali ostaje nosiva svaki dan.</h2>
              </div>
              <p className="section-copy">
                Fokus je na frizurama koje pristaju licu, životnom ritmu i osjećaju koji želiš imati kad izađeš iz salona.
              </p>
            </div>
          </motion.div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {salonData.services.map((service) => (
              <motion.article
                key={service.name}
                variants={fadeUp}
                className="glass-card rounded-[30px] p-6 md:p-8"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-serif text-[2rem] leading-none tracking-[-0.04em] text-[#4e343d]">
                      {service.name}
                    </p>
                    <p className="mt-3 max-w-md text-sm leading-7 text-[#6f5962]">
                      {service.detail}
                    </p>
                  </div>
                  <span className="inline-flex w-fit rounded-full bg-[#f6e3df] px-4 py-2 text-sm font-bold text-[#8f5d68]">
                    {service.price}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="iskustvo" className="section-shell pt-24 md:pt-32">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="glass-card rounded-[34px] p-7 md:p-10"
          >
            <motion.div variants={fadeUp}>
              <span className="section-label">Salon ritual</span>
              <h2 className="mt-6 font-serif text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.04em] text-[#412b33]">
                Pregledno iskustvo od poziva do završnog stylinga.
              </h2>
            </motion.div>

            <motion.div variants={stagger} className="mt-8 space-y-5">
              {salonData.rituals.map((step, index) => (
                <motion.div
                  key={step.title}
                  variants={fadeUp}
                  className="rounded-[24px] border border-white/60 bg-white/65 p-5"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3d8d2] text-sm font-bold text-[#7b4b54]">
                      0{index + 1}
                    </span>
                    <p className="font-semibold text-[#553741]">{step.title}</p>
                  </div>
                  <p className="text-sm leading-7 text-[#6a545d]">{step.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid gap-5"
          >
            <motion.div variants={fadeUp} className="rounded-[34px] bg-[#4f333d] p-7 text-white md:p-10">
              <span className="section-label border-white/20 bg-white/10 text-white before:bg-white">
                Zašto klijentice ostaju
              </span>
              <div className="mt-7 space-y-5">
                {salonData.benefits.map((benefit) => (
                  <div key={benefit} className="flex gap-4">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10">
                      <Star className="h-4 w-4 text-[#f0d09a]" />
                    </div>
                    <p className="text-sm leading-7 text-white/80">{benefit}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="grid gap-5 md:grid-cols-2">
              <div className="overflow-hidden rounded-[30px]">
                <Image
                  src={salonData.gallery[1].src}
                  alt={salonData.gallery[1].alt}
                  width={900}
                  height={900}
                  className="h-full min-h-[280px] w-full object-cover"
                />
              </div>
              <div className="glass-card rounded-[30px] p-7">
                <p className="font-serif text-[2.4rem] leading-none tracking-[-0.04em] text-[#4a3038]">
                  Rezervacije samo telefonom
                </p>
                <p className="mt-4 text-sm leading-7 text-[#67525b]">
                  Umjesto forme, naglasak je na brzom i osobnom dogovoru. Tako je lakše uskladiti uslugu, trajanje i idealan termin.
                </p>
                <a
                  href={`tel:${salonData.phoneLink}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f0d1d0] px-5 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#6d4350] transition hover:bg-[#ebc1c3]"
                >
                  <Phone className="h-4 w-4" />
                  {salonData.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="galerija" className="section-shell pt-24 md:pt-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="section-label">Galerija dojma</span>
              <h2 className="mt-6 section-title">Vizual koji ostaje mekan, svjež i elegantan.</h2>
            </div>
            <p className="section-copy">
              Dinamičan raspored kartica daje stranici više života, a fokus ostaje na njezi, teksturi i osjećaju luksuza bez pretjerivanja.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
            <motion.div variants={fadeUp} className="overflow-hidden rounded-[34px]">
              <Image
                src={salonData.gallery[2].src}
                alt={salonData.gallery[2].alt}
                width={1200}
                height={950}
                className="h-full min-h-[430px] w-full object-cover"
              />
            </motion.div>
            <motion.div variants={fadeUp} className="grid gap-5">
              <div className="glass-card rounded-[30px] p-7">
                <p className="font-serif text-[2.2rem] leading-none tracking-[-0.04em] text-[#4a3038]">
                  Ugođaj salona
                </p>
                <p className="mt-4 text-sm leading-7 text-[#68535c]">
                  Paleta je topla i ugodna, s dovoljno kontrasta da sve ostane pregledno i premium i na mobitelu i na desktopu.
                </p>
              </div>
              <div className="rounded-[30px] bg-[#f3e3d2] p-7">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8b625e]">
                  Phone-first kontakt
                </p>
                <p className="mt-4 font-serif text-[2.2rem] leading-none tracking-[-0.04em] text-[#5a3c46]">
                  Brz poziv je najkraći put do slobodnog termina.
                </p>
                <a
                  href={`tel:${salonData.phoneLink}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d0b099] bg-white/70 px-5 py-3 text-sm font-bold text-[#5f3a46]"
                >
                  Nazovi sada
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="section-shell pt-24 md:pt-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="rounded-[38px] bg-[linear-gradient(135deg,#5f3a46,#87616b)] px-6 py-10 text-white md:px-10 md:py-14"
        >
          <motion.div variants={fadeUp}>
            <span className="section-label border-white/20 bg-white/10 text-white before:bg-white">
              Dojmovi klijentica
            </span>
          </motion.div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {salonData.testimonials.map((item) => (
              <motion.article
                key={item.name}
                variants={fadeUp}
                className="rounded-[28px] border border-white/10 bg-white/10 p-6 backdrop-blur-sm"
              >
                <div className="mb-4 flex gap-1 text-[#f0d09a]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-7 text-white/85">{item.text}</p>
                <p className="mt-5 font-semibold tracking-[0.1em] text-white/95">
                  {item.name}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="kontakt" className="section-shell pt-24 md:pt-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]"
        >
          <motion.div variants={fadeUp}>
            <span className="section-label">Kontakt</span>
            <h2 className="mt-6 section-title">Za termin je dovoljan jedan kratak poziv.</h2>
            <p className="mt-6 section-copy">
              Stranica je namjerno postavljena bez forme za rezervaciju kako bi dogovor bio osobniji, brži i jednostavniji. Ako želiš, kasnije možemo dodati i WhatsApp ili Viber CTA.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="glass-card rounded-[34px] p-7 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#91626d]">
              Danijela Hair Studio
            </p>
            <a
              href={`tel:${salonData.phoneLink}`}
              className="mt-4 block font-serif text-[clamp(2.2rem,5vw,4rem)] leading-none tracking-[-0.05em] text-[#4f333d]"
            >
              {salonData.phoneDisplay}
            </a>
            <p className="mt-4 text-sm leading-7 text-[#69545d]">
              Rezervacije isključivo telefonom. Za inspiraciju i dodatni dojam posjeti i Instagram profil salona.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <a
                href={`tel:${salonData.phoneLink}`}
                className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#5f3a46] px-6 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#734853]"
              >
                <Phone className="h-4 w-4" />
                Nazovi
              </a>
              <a
                href={salonData.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-[#d1b4b0] bg-white/75 px-6 text-sm font-bold uppercase tracking-[0.18em] text-[#5f3a46] transition hover:bg-white"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            </div>

            <div className="mt-8 rounded-[26px] bg-white/60 p-5 soft-outline">
              <p className="text-sm font-semibold text-[#553741]">Napomena</p>
              <p className="mt-2 text-sm leading-7 text-[#6b5760]">{salonData.contactNote}</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <footer className="section-shell pt-16">
        <div className="flex flex-col gap-4 border-t border-[#e7d6d3] py-8 text-sm text-[#7a636c] md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 Danijela Hair Studio. Elegantan phone-first salon experience.
          </p>
          <p>Topla paleta, čista struktura i pregledno iskustvo na svim ekranima.</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-3 z-50 px-3 md:hidden">
        <a
          href={`tel:${salonData.phoneLink}`}
          className="glass-card flex h-16 items-center justify-center gap-3 rounded-full px-5 text-sm font-bold uppercase tracking-[0.2em] text-[#5f3a46]"
        >
          <Phone className="h-4 w-4" />
          Nazovi za termin
        </a>
      </div>
    </main>
  );
}
