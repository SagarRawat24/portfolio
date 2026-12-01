"use client";

import { motion } from "framer-motion";
import { CornerFrame } from "./ui/Learnaboutbutton";

export type Blog = {
  title: string;
  link: string;
};

type BlogSectionProps = {
  blogs: Blog[];
  heading?: string; // optional, defaults to "Blogs"
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export default function Blogs({ blogs, heading = "Blogs" }: BlogSectionProps) {
  if (!blogs.length) return null;

  return (
    <section id="blogs" className=" w-full max-w-2xl mx-auto ">

      <motion.div variants={item} className="h-fit w-fit">
        <CornerFrame
      
          size="sm"
          className="[--cf-size:6px] [--cf-thickness:2px] [--cf-offset:1px] text-lg text-black dark:text-white bg-[#FFFFFF] dark:bg-[#0A0A0A] sm:mb-10 mb-7 sm:mx-7 mx-7"
          cornerClassName="border-black dark:border-white/50"
        >
          Blogs
        </CornerFrame>
      </motion.div>


      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-col gap-3"
      >
        {blogs.map(({ title, link }) => (
          <motion.li key={link} variants={item}>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center ml-5 hover:text-blue-400 justify-between rounded-sm  px-4 py-3 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-900"
            >
              <span className="font-medium ">{title}</span>
              <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}