
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import {
  ArrowRight,
  Check,
  Target,
  Zap,
  TrendingUp,
  Users,
} from "lucide-react";

const CORAL = "#FF6252";
const LAVENDER = "#E5D5FD";
const PURPLE = "#230958";
const DARK = "#17131D";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 18,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring" as const,
        bounce: 0.3,
        duration: 1.2,
      },
    },
  },
};

const stats = [
  { value: "£150", label: "Per qualified meeting" },
  { value: "20–30+", label: "Target appointments / month" },
  { value: "2022", label: "Delivering since" },
  { value: "£0", label: "Monthly retainer" },
];

const industries = [
  "SaaS",
  "Fintech",
  "HR Tech",
  "Martech",
  "Professional Services",
];

const benefits = [
  "Exclusive leads (never shared)",
  "Qualified meetings booked straight into your calendar",
  "Done-for-you LinkedIn, email & expert cold calling",
];

const floatingVariants = {
  animate: {
    y: [0, -12, 0],
    rotate: [0, 2, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#FF6252]/15 text-[#FF6252] ${className}`}
    >
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  );
}

export default function HeroSection() {
  const marketMessage = encodeURIComponent(
    `Hi LeadXDeal! 👋

I visited your website and would like to check whether my target market is available for exclusive B2B leads and qualified sales meetings.

Could you please help me with:
• Market and industry availability
• Target audience and decision-maker coverage
• Lead generation and appointment-setting options

My target market:
Industry:
Target location:
Ideal customer profile:

Looking forward to hearing from you. Thank you!`
  );

  return (
    <main className="relative mx-3 overflow-hidden rounded-[2rem] border border-[#230958]/10 bg-[#E5D5FD] text-[#17131D] shadow-[0_25px_100px_rgba(35,9,88,0.12)]">

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(35,9,88,0.12) 1px, transparent 1px),
              linear-gradient(90deg, rgba(35,9,88,0.12) 1px, transparent 1px)
            `,
            backgroundSize: "54px 54px",
          }}
        />

        <motion.div
          animate={{
            x: [0, 70, -30, 0],
            y: [0, 25, -15, 0],
            scale: [1, 1.12, 0.95, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[320px] left-[15%] h-[650px] w-[650px] rounded-full bg-white/70 blur-[140px]"
        />

        <motion.div
          animate={{
            x: [0, -60, 30, 0],
            y: [0, 40, -20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[-260px] top-[20%] h-[550px] w-[550px] rounded-full bg-[#FF6252]/15 blur-[130px]"
        />

        <motion.div
          animate={{
            opacity: [0.2, 0.45, 0.2],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-220px] left-[20%] h-[450px] w-[650px] rounded-full bg-[#230958]/10 blur-[120px]"
        />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(229,213,253,0.3)_100%)]" />
      </div>

      {/* HERO CONTENT */}
      <section className="relative z-10 w-full">
        <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1440px] flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8 sm:pb-20 sm:pt-32 lg:items-start lg:px-14 lg:pb-24 lg:pt-36 xl:px-20">

          {/* BRAND BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, type: "spring" }}
            className="mb-7"
          >
            <div className="relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#230958]/15 bg-white/40 px-4 py-2.5 shadow-[0_0_35px_rgba(35,9,88,0.06)] backdrop-blur-xl sm:px-5">

              <motion.span
                aria-hidden="true"
                animate={{ x: ["-100%", "250%"] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF6252]/20 to-transparent blur-sm"
              />

              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6252] opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF6252]" />
              </span>

              <span className="relative text-xs font-black uppercase tracking-[0.19em] text-[#230958] sm:text-sm">
                LeadXDeal
              </span>

              <span className="relative h-4 w-px bg-[#230958]/20" />

              <span className="relative text-[10px] font-semibold tracking-wide text-[#51465C] sm:text-xs">
                B2B Growth Engine
              </span>
            </div>
          </motion.div>

          {/* EYEBROW */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-5"
          >
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#230958] sm:text-sm sm:tracking-[0.3em]">
              Where Leads Become{" "}
              <span className="text-[#FF6252]">Deals</span>
            </p>
          </motion.div>

          {/* MAIN HEADLINE */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-20 mx-auto w-full max-w-6xl text-center text-[clamp(2.2rem,6.5vw,5.5rem)] font-black leading-[1.08] tracking-[-0.055em] text-[#17131D] sm:text-6xl md:text-7xl lg:mx-0 lg:text-left lg:text-8xl xl:text-[6rem]"
          >
            Exclusive Leads.
            <span className="mt-2 block text-[#230958]">
              Booked Meetings.
            </span>
            <span className="mt-2 block text-[#FF6252]">
              Real Sales Conversations.
            </span>
          </motion.h1>

          {/* HEADLINE SUPPORT */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 max-w-4xl text-center text-lg font-semibold leading-8 text-[#39313F] sm:text-xl sm:leading-9 lg:mx-0 lg:text-left lg:text-2xl"
          >
            We are your complete growth partner to{" "}
            <span className="font-black text-[#230958]">
              skyrocket your sales and ROI.
            </span>
          </motion.p>

          {/* DESCRIPTION */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-5 max-w-4xl text-center lg:mx-0 lg:text-left"
          >
            <p className="text-base leading-8 text-[#51465C] sm:text-lg sm:leading-9">
              Not just shared random leads, but{" "}
              <span className="font-bold text-[#17131D]">
                ready-to-buy customers
              </span>{" "}
              for you — with our AI-powered{" "}
              <span className="font-black text-[#230958]">
                Appointment Setting Engine
              </span>{" "}
              designed to help 10X your sales.
            </p>

            <p className="mt-4 text-base leading-8 text-[#51465C] sm:text-lg sm:leading-9">
              Get BANT-qualified booked sales meetings delivered to your
              calendar every month, while your competitors waste time on cold
              lists, burn budget on shared leads, and wait months for a new SDR
              to ramp up.
            </p>
          </motion.div>

          {/* VALUE PROPOSITION */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-7"
          >
            <p className="text-lg font-black text-[#230958] sm:text-xl">
              You close deals. We handle everything else.
            </p>
          </motion.div>

          {/* BENEFITS */}
          <AnimatedGroup
            variants={{
              container: {
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.65,
                  },
                },
              },
              ...transitionVariants,
            }}
            className="relative z-20 mx-auto mt-7 flex max-w-5xl flex-wrap items-center justify-center gap-3 lg:mx-0 lg:justify-start"
          >
            {benefits.map((item) => (
              <div
                key={item}
                className="group flex items-center gap-2.5 rounded-full border border-[#230958]/10 bg-white/50 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6252]/50 hover:bg-white/80 hover:shadow-[0_0_25px_rgba(255,98,82,0.10)]"
              >
                <CheckIcon className="h-5 w-5" />

                <span className="text-left text-xs font-semibold leading-5 text-[#39313F] sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </AnimatedGroup>

          {/* CTA BUTTONS */}
          <AnimatedGroup
            variants={{
              container: {
                visible: {
                  transition: {
                    staggerChildren: 0.12,
                    delayChildren: 0.8,
                  },
                },
              },
              ...transitionVariants,
            }}
            className="relative z-20 mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row lg:items-start lg:justify-start"
          >

            {/* PRIMARY CTA */}
            <HoverBorderGradient
              as={Link}
              href="/book-a-call"
              containerClassName="rounded-full"
              className="group relative flex min-h-[56px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[#FF6252] px-7 py-4 text-sm font-black text-white shadow-[0_0_30px_rgba(255,98,82,0.20)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F25445] hover:shadow-[0_0_45px_rgba(255,98,82,0.30)] sm:px-8 sm:text-base"
              duration={1}
              clockwise={true}
            >
              <span className="relative z-10 whitespace-nowrap">
                Book Your Strategy Call
              </span>

              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

              <motion.span
                aria-hidden="true"
                animate={{ x: ["-120%", "250%"] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
                className="absolute inset-y-0 w-1/3 -skew-x-12 bg-white/30 blur-sm"
              />
            </HoverBorderGradient>

            {/* SECONDARY CTA */}
            <a
              href={`https://wa.me/917483266259?text=${marketMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Check market availability on WhatsApp"
              className="group flex min-h-[56px] items-center justify-center gap-2 rounded-full border border-[#230958]/20 bg-white/40 px-7 py-4 text-sm font-bold text-[#230958] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#230958] hover:bg-white/70 sm:px-8 sm:text-base"
            >
              <span>See If My Market Is Available</span>

              <ArrowRight className="h-4 w-4 text-[#FF6252] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </AnimatedGroup>

          {/* REASSURANCE */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            className="mt-5 text-center text-xs leading-6 text-[#655A70] sm:text-sm lg:text-left"
          >
            No monthly retainer. No long-term contract. Pay per qualified
            meeting.
          </motion.p>

          {/* STATS */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15 }}
            className="mt-14 w-full max-w-5xl sm:mt-16 lg:mx-0"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#230958] text-white shadow-[0_20px_80px_rgba(35,9,88,0.2)]">

              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute left-0 top-0 h-[2px] w-1/2 bg-gradient-to-r from-transparent via-[#FF6252] to-white"
              />

              <div className="grid grid-cols-2 md:grid-cols-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -3 }}
                    className={`group relative px-4 py-6 text-center transition-colors duration-300 hover:bg-white/[0.06] sm:px-6 sm:py-7 ${
                      index < 2
                        ? "border-b border-white/10 md:border-b-0"
                        : ""
                    } ${
                      index % 2 === 0
                        ? "md:border-r md:border-white/10"
                        : ""
                    }`}
                  >
                    <div className="text-3xl font-black tracking-tight text-white transition-colors duration-300 group-hover:text-[#FF6252] sm:text-4xl">
                      {stat.value}
                    </div>

                    <div className="mx-auto mt-2 max-w-[180px] text-xs leading-5 text-white/65 sm:text-sm">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* INDUSTRIES */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-10 w-full text-center sm:mt-12 lg:text-left"
          >
            <p className="mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-[#655A70] sm:text-xs">
              Built for B2B growth teams
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 lg:justify-start">
              {industries.map((industry, index) => (
                <React.Fragment key={industry}>
                  <motion.span
                    whileHover={{ y: -2, color: CORAL }}
                    transition={{ duration: 0.2 }}
                    className="cursor-default text-xs font-bold text-[#51465C] transition-colors sm:text-sm"
                  >
                    {industry}
                  </motion.span>

                  {index < industries.length - 1 && (
                    <span className="text-[#230958]/40">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>

          {/* FLOATING DECORATIVE ELEMENTS */}
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="pointer-events-none absolute right-[4%] top-[24%] hidden lg:block"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#230958]/15 bg-white/40 text-[#230958] shadow-[0_0_35px_rgba(35,9,88,0.08)] backdrop-blur-xl">
              <Target className="h-6 w-6" />
            </div>
          </motion.div>

          <motion.div
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1 }}
            className="pointer-events-none absolute right-[10%] top-[48%] hidden lg:block"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF6252]/20 bg-[#FF6252]/10 text-[#FF6252] shadow-[0_0_30px_rgba(255,98,82,0.08)] backdrop-blur-xl">
              <Zap className="h-5 w-5" />
            </div>
          </motion.div>

          <motion.div
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 0.5 }}
            className="pointer-events-none absolute bottom-[28%] left-[3%] hidden lg:block"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#230958]/10 bg-white/40 text-[#230958] backdrop-blur-xl">
              <TrendingUp className="h-5 w-5" />
            </div>
          </motion.div>

          <motion.div
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1.5 }}
            className="pointer-events-none absolute bottom-[16%] right-[5%] hidden xl:block"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#230958]/10 bg-white/40 text-[#230958] backdrop-blur-xl">
              <Users className="h-5 w-5" />
            </div>
          </motion.div>

        </div>
      </section>
    </main>
  );
}
