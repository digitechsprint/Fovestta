"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Check, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { LANDING_PAGES, OFFICE, type LandingPage } from "@/lib/landing-pages-data";
import { PremiumBackground } from "./PremiumBackground";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export function LandingPageView({ page }: { page: LandingPage }) {
  const related = page.related
    .map((path) => LANDING_PAGES.find((p) => p.path === path))
    .filter(Boolean) as LandingPage[];

  return (
    <div className="bg-[#FCFCFF] overflow-hidden">
      {/* Hero */}
      <section className="relative pt-24 pb-14 lg:pt-28 lg:pb-16 overflow-hidden">
        <PremiumBackground variant="elegant" />
        <div className="relative z-10 max-w-[80rem] mx-auto px-4">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
            <div>
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] font-bold text-gray-400 mb-6">
                <Link href="/" className="hover:text-[#8B5CF6] transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-gray-600">{page.label}</span>
              </nav>
              <motion.span {...fadeIn} className="inline-block px-3 py-1 mb-4 rounded-full bg-purple-50 text-[#7C3AED] text-[13px] font-bold">
                {page.eyebrow}
              </motion.span>
              <motion.h1 {...fadeIn} className="text-[34px] lg:text-[48px] font-bold text-gray-900 leading-[1.1] mb-5 tracking-tight">
                {page.h1}
              </motion.h1>
              <motion.p {...fadeIn} transition={{ delay: 0.1 }} className="text-[18px] lg:text-[20px] text-gray-600 font-medium max-w-2xl leading-relaxed mb-8">
                {page.tagline}
              </motion.p>
              <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="flex flex-wrap gap-3">
                <Link
                  href="/request-demo"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white font-bold rounded-xl shadow-lg hover:scale-[1.03] transition-transform"
                >
                  Book a Free Demo
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={OFFICE.phoneHref}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white border border-gray-200 text-gray-800 font-bold rounded-xl hover:border-purple-300 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {OFFICE.phoneDisplay}
                </a>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-[28px] overflow-hidden border border-gray-100 shadow-xl aspect-[4/3] bg-white"
            >
              <Image src={page.imageUrl} alt={page.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 35rem" className="object-cover object-top" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-10">
        <div className="max-w-[70rem] mx-auto px-4 space-y-5">
          {page.intro.map((para) => (
            <motion.p key={para.slice(0, 40)} {...fadeIn} className="text-[17px] lg:text-[18px] text-gray-700 leading-relaxed max-w-4xl">
              {para}
            </motion.p>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="max-w-[70rem] mx-auto px-4">
          <motion.h2 {...fadeIn} className="text-[26px] lg:text-[34px] font-bold text-gray-900 mb-8 tracking-tight">
            Key features of {page.h1.replace(/^HRMS/, "Fovestta™ HRMS")}
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {page.features.map((f, idx) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
                className="flex gap-4 p-6 rounded-2xl border border-gray-100 bg-[#FCFCFF]"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-gray-900 mb-1.5">{f.title}</h3>
                  <p className="text-[15px] text-gray-600 leading-relaxed">{f.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-[15px] text-gray-600">
            Explore every module on our <Link href="/features" className="font-bold text-[#7C3AED] hover:underline">features page</Link> or compare plans on{" "}
            <Link href="/pricing" className="font-bold text-[#7C3AED] hover:underline">pricing</Link>.
          </p>
        </div>
      </section>

      {/* Why */}
      <section className="py-12">
        <div className="max-w-[70rem] mx-auto px-4">
          <motion.h2 {...fadeIn} className="text-[26px] lg:text-[32px] font-bold text-gray-900 mb-8 tracking-tight">{page.whyTitle}</motion.h2>
          <div className="rounded-[24px] bg-white border border-gray-100 p-6 lg:p-8 grid md:grid-cols-2 gap-4">
            {page.why.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-[#8B5CF6]" strokeWidth={3} />
                </div>
                <span className="text-gray-700 font-medium leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas + office */}
      <section className="py-12 bg-white">
        <div className="max-w-[70rem] mx-auto px-4 grid lg:grid-cols-[1.4fr_1fr] gap-8">
          {page.areas && page.areasTitle ? (
            <div>
              <motion.h2 {...fadeIn} className="text-[24px] lg:text-[30px] font-bold text-gray-900 mb-6 tracking-tight">{page.areasTitle}</motion.h2>
              <div className="flex flex-wrap gap-2.5">
                {page.areas.map((area) => (
                  <span key={area} className="px-4 py-2 rounded-full border border-gray-200 bg-[#FCFCFF] text-[14px] font-semibold text-gray-700">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <motion.h2 {...fadeIn} className="text-[24px] lg:text-[30px] font-bold text-gray-900 mb-4 tracking-tight">Serving businesses across India</motion.h2>
              <p className="text-[16px] text-gray-600 leading-relaxed">
                Fovestta™ is used by companies across India, with implementation and support led from our office in Noida, Delhi NCR.
              </p>
            </div>
          )}
          <div className="rounded-[24px] border border-gray-100 bg-[#FCFCFF] p-6 lg:p-8">
            <h2 className="text-[20px] font-bold text-gray-900 mb-5">Visit or contact us</h2>
            <ul className="space-y-4 text-[15px] text-gray-700">
              <li className="flex gap-3"><MapPin className="w-5 h-5 text-[#8B5CF6] flex-shrink-0 mt-0.5" /><span>Fovestta™, {OFFICE.addressDisplay}</span></li>
              <li className="flex gap-3"><Phone className="w-5 h-5 text-[#8B5CF6] flex-shrink-0 mt-0.5" /><a href={OFFICE.phoneHref} className="hover:text-[#7C3AED]">{OFFICE.phoneDisplay}</a></li>
              <li className="flex gap-3"><Mail className="w-5 h-5 text-[#8B5CF6] flex-shrink-0 mt-0.5" /><a href={`mailto:${OFFICE.email}`} className="hover:text-[#7C3AED]">{OFFICE.email}</a></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12">
        <div className="max-w-[50rem] mx-auto px-4">
          <motion.h2 {...fadeIn} className="text-[26px] lg:text-[32px] font-bold text-gray-900 mb-8 tracking-tight">Frequently asked questions</motion.h2>
          <div className="space-y-4">
            {page.faqs.map((faq) => (
              <div key={faq.q} className="p-6 rounded-2xl border border-gray-100 bg-white">
                <h3 className="text-[16px] font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-[15px] text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-10 bg-white">
          <div className="max-w-[70rem] mx-auto px-4">
            <h2 className="text-[22px] font-bold text-gray-900 mb-6 tracking-tight">Related</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.path}
                  href={rel.path}
                  className="group p-6 rounded-2xl border border-gray-100 bg-[#FCFCFF] hover:shadow-lg hover:border-purple-200 transition-all"
                >
                  <h3 className="text-[16px] font-bold text-gray-900 mb-2 group-hover:text-[#8B5CF6] transition-colors">{rel.label}</h3>
                  <p className="text-[14px] text-gray-500 leading-relaxed">{rel.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-14">
        <div className="max-w-[70rem] mx-auto px-4">
          <motion.div
            {...fadeIn}
            className="rounded-[28px] bg-gradient-to-br from-[#6B46FF] to-[#4F46E5] p-10 lg:p-14 text-center text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <h2 className="text-2xl lg:text-3xl font-bold mb-3">See Fovestta™ in action</h2>
              <p className="text-purple-100 font-medium mb-8 max-w-xl mx-auto">
                Book a free demo and we&apos;ll show you how Fovestta™ fits your company&apos;s size, locations and compliance needs.
              </p>
              <Link
                href="/request-demo"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-[#6B46FF] font-bold rounded-xl shadow-lg hover:bg-gray-50 hover:scale-105 transition-all"
              >
                Book a Free Demo
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
