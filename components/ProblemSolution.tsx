
"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const problems = [
  {
    number: "01",
    title: "Inconsistent Pipeline Kills Growth",
    description:
      "Most B2B companies rely on referrals, inbound signups and the occasional burst of outreach. That means feast-or-famine quarters. You cannot scale what you cannot predict, and hoping the next demo request arrives is not a growth strategy.",
    solutionTitle: "Predictable Pipeline System",
    solutionDescription:
      "Our multi-channel system (LinkedIn + email + expert cold calling, backed by AI-powered automation) produces a steady flow of BANT-qualified meetings every month. Your calendar fills on a schedule, not on luck.",
  },
  {
    number: "02",
    title: "Random Lead Lists Burn Your Budget",
    description:
      "Bought lists and shared lead marketplaces hand the same contact to you and several competitors. You pay for volume, race to the bottom on price, and spend your best hours sorting out who is actually worth a call.",
    solutionTitle: "100% Exclusive, Qualified Leads",
    solutionDescription:
      "Every prospect we deliver is exclusively yours and never shared. Each one has been checked against your agreed qualification criteria before it reaches your calendar. You are the only voice they hear from.",
  },
  {
    number: "03",
    title: "Hiring SDRs Is Expensive & Risky",
    description:
      "The average UK BDR base salary is £34,200 (£41,100 in London) and typical SDR/BDR OTE runs £40k–£75k, before recruitment, onboarding, software, management, holidays and employer costs. You pay in full whether they book meetings or not.",
    solutionTitle: "SDR Output Without The Payroll",
    solutionDescription:
      "Get the output of a dedicated sales development team for a fraction of the fixed cost. Our specialists and systems handle prospecting, outreach, qualification and appointment setting. You start with a one-month pilot, then move to a plan built around your goals.",
  },
];

const marketMessage = encodeURIComponent(
  `Hi LeadXDeal! 👋

I visited your website and would like to get a custom growth plan for my business.

I'd like to discuss:
• Generating exclusive B2B leads
• Reaching the right decision-makers
• BANT-qualified sales meetings
• A lead generation strategy tailored to my market
• Pricing and the performance-based model

Business name:
Website:
Industry:
Target market/location:

Could you help me understand the best approach for my business?

Thank you!`
);

function ProblemCard({
  item,
  index,
  inView,
}: {
  item: (typeof problems)[number];
  index: number;
  inView: boolean;
}) {
  return (
    <React.Fragment>
      {/* PROBLEM */}
      <motion.div
        initial={{ opacity: 0, x: -25 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{
          duration: 0.65,
          delay: index * 0.12,
        }}
        className="relative border-l-[6px] border-[#E65740] bg-[#FBEDEA] p-5 sm:p-7"
      >
        <p className="mb-2 text-xs font-black tracking-[0.28em] text-[#E65740] sm:text-sm">
          THE PROBLEM
        </p>

        <h3 className="text-xl font-bold leading-tight text-[#230958] sm:text-2xl">
          {item.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-[#51465C] sm:text-base sm:leading-7">
          {item.description}
        </p>
      </motion.div>

      {/* SOLUTION */}
      <motion.div
        initial={{ opacity: 0, x: 25 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{
          duration: 0.65,
          delay: index * 0.12 + 0.08,
        }}
        className="relative border-l-[6px] border-[#230958] bg-[#F0ECF8] p-5 sm:p-7"
      >
        <p className="mb-2 text-xs font-black tracking-[0.28em] text-[#230958] sm:text-sm">
          THE SOLUTION
        </p>

        <h3 className="text-xl font-bold leading-tight text-[#230958] sm:text-2xl">
          {item.solutionTitle}
        </h3>

        <p className="mt-3 text-sm leading-6 text-[#51465C] sm:text-base sm:leading-7">
          {item.solutionDescription}
        </p>
      </motion.div>
    </React.Fragment>
  );
}

export default function ProblemSolution() {
  const sectionRef = useRef<HTMLElement>(null);

  const inView = useInView(sectionRef, {
    once: true,
    margin: "-100px",
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-10 max-w-5xl text-center sm:mb-12"
        >
          <p className="mb-3 text-xs font-black uppercase tracking-[0.3em] text-[#E65740] sm:text-sm">
            THE PROBLEM
          </p>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-[#230958] sm:text-4xl md:text-5xl">
            Why Your Business Is Stuck (And How to Fix It Fast)
          </h2>

          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: 84 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-5 h-[5px] bg-[#E65740]"
          />
        </motion.div>

        {/* PROBLEM / SOLUTION COMPARISON */}
        <div className="grid gap-2 md:grid-cols-2 md:gap-1">

          {problems.map((item, index) => (
            <ProblemCard
              key={item.number}
              item={item}
              index={index}
              inView={inView}
            />
          ))}

        </div>

        {/* FINAL STATEMENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="relative mt-8 overflow-hidden bg-[#230958] px-6 py-9 text-center sm:mt-10 sm:px-10 sm:py-12"
        >
          {/* Decorative coral accent */}
          <div className="absolute left-0 top-0 h-1 w-full bg-[#E65740]" />

          <h3 className="relative text-xl font-bold leading-relaxed text-white sm:text-2xl md:text-3xl">
            Stop asking &ldquo;How much does an SDR cost?&rdquo;
          </h3>

          <p className="relative mx-auto mt-2 max-w-4xl text-xl font-bold leading-relaxed text-[#E65740] sm:text-2xl md:text-3xl">
            Start asking &ldquo;How much does one qualified sales opportunity
            cost me?&rdquo;
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-7 flex justify-center"
        >
          <motion.a
            href={`https://wa.me/917483266259?text=${marketMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get your custom growth plan on WhatsApp"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex min-h-[54px] items-center justify-center gap-2 bg-[#E65740] px-8 py-4 text-sm font-bold text-white shadow-md shadow-[#E65740]/15 transition-colors duration-300 hover:bg-[#CF4935] sm:text-base"
          >
            Get Your Custom Growth Plan

            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
          }
