"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaFacebookF } from "react-icons/fa";
import {
  RxGithubLogo,
  RxInstagramLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

// Facebook canonical URL (the share link facebook.com/share/1DsePgTpbV/ redirects here).
const FACEBOOK_URL = "https://www.facebook.com/salowtechnologies";

// Instagram is his personal account and stays untouched. Flip this one flag to
// false to drop the Instagram link from this page without touching anything else.
const SHOW_INSTAGRAM = true;

const PROFILE_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/puppala-prudhvi-n-63a48b3a2",
    Icon: RxLinkedinLogo,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/puppala_prudhvi_1015",
    Icon: RxInstagramLogo,
  },
  { label: "Facebook", href: FACEBOOK_URL, Icon: FaFacebookF },
  {
    label: "GitHub",
    href: "https://github.com/puppalaprudhvinagasai",
    Icon: RxGithubLogo,
  },
  { label: "Salow Technologies", href: "https://salowtech.com/", Icon: null },
].filter(({ label }) => SHOW_INSTAGRAM || label !== "Instagram");

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-row items-center justify-center px-6 md:px-20 mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.9]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            Chief Operating Officer at Salow Technologies
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-3 mt-6 text-4xl md:text-6xl font-bold text-white max-w-[650px] w-auto h-auto"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            Puppala Prudhvi Naga Sai
          </span>
          <span className="text-xl md:text-2xl font-medium text-gray-300">
            Chief Operating Officer at Salow Technologies
          </span>
        </motion.div>

        <div className="flex lg:hidden justify-start">
          <Image
            src="/puppala-prudhvi-naga-sai.jpg"
            alt="Puppala Prudhvi Naga Sai, Chief Operating Officer at Salow Technologies"
            width={140}
            height={140}
            unoptimized
            priority
            className="h-[140px] w-[140px] rounded-full border-2 border-[#7042f88b] object-cover"
          />
        </div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base md:text-lg text-gray-400 my-5 max-w-[600px] leading-relaxed"
        >
          I&apos;m the Chief Operating Officer at Salow Technologies, a software
          company in Surat building websites, mobile apps, ERP, CRM and AI tools
          for growing businesses. I lead product development, operations and the
          team, and I build Salow IDE, an AI-native development environment, and
          the developer tools for Salow OS. I&apos;m a Computer Engineering
          student at Sri Vasavi Institute of Engineering &amp; Technology,
          graduating in 2027, and I write code every day in React, Node.js,
          TypeScript, Java, Python and MySQL.
        </motion.p>

        <motion.div
          variants={slideInFromLeft(0.9)}
          className="flex flex-row flex-wrap items-center gap-x-6 gap-y-3"
        >
          {PROFILE_LINKS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="me noreferrer noopener"
              className="flex flex-row items-center text-sm text-gray-300 hover:text-white transition"
            >
              {Icon ? <Icon className="mr-2 h-4 w-4 text-purple-400" /> : null}
              {label}
            </a>
          ))}
          <a
            href="mailto:puppalaprudhvinagasai@gmail.com"
            className="text-sm text-gray-300 hover:text-white transition"
          >
            Email
          </a>
        </motion.div>

        <motion.a
          href="#projects"
          variants={slideInFromLeft(1)}
          className="py-2.5 px-6 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px]"
        >
          View Projects
        </motion.a>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full hidden lg:flex justify-center items-center"
      >
        <div className="relative flex items-center justify-center">
          <Image
            src="/hero-bg.svg"
            alt=""
            height={650}
            width={650}
            priority
            draggable={false}
            className="select-none opacity-60"
          />
          <Image
            src="/puppala-prudhvi-naga-sai.jpg"
            alt="Puppala Prudhvi Naga Sai, Chief Operating Officer at Salow Technologies"
            width={320}
            height={320}
            unoptimized
            priority
            className="absolute h-[320px] w-[320px] rounded-full border-4 border-[#2A0E61] object-cover shadow-[0_0_60px_rgba(112,66,248,0.45)]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};
