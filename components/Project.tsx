// import { motion } from "framer-motion";

// import {
//     Tooltip,
//     TooltipContent,
//     TooltipProvider,
//     TooltipTrigger,
// } from "@/components/ui/tooltip";
// import { FaGithub, FaNodeJs,FaCode } from "react-icons/fa";
// import { GoVideo } from "react-icons/go";
// import { RiNextjsFill } from "react-icons/ri";
// import { BiLogoPostgresql } from "react-icons/bi";
// import { TbBrandSocketIo } from "react-icons/tb";
// import { SiRedis,SiExpress } from "react-icons/si";

// const iconBtn =
//     "inline-flex p-2 items-center justify-center rounded-md  border-neutral-800 dark:border-neutral-600 " +
//     "text-neutral-100 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-800 cursor-pointer";

// export default function Project() {
//     return (
//         <TooltipProvider>
//             <motion.div className="my-2 flex w-full gap-x-3 rounded-sm border border-dashed p-3">
//                 <div className="h-45 w-1/2 overflow-hidden rounded-sm border">
//                     <img
//                         src="/sample.png"
//                         alt="Sample"
//                         className="h-full w-full rounded-sm object-cover"
//                     />
//                 </div>


//                 <div className=" h-45 w-1/2 items-start justify-between rounded-sm border p-2 space-y-2">




//                     <div className="flex w-full items-center justify-between">
//                         {/* Title - left */}
//                         <span className="text-lg font-medium">Twin</span>

//                         {/* Icons - right */}
//                         <div className="flex items-center gap-x-2 ">
//                             {/* Demo */}
//                             <Tooltip>
//                                 <TooltipTrigger
//                                     type="button"
//                                     aria-label="Watch demo"
//                                     className={iconBtn}
//                                     onClick={() => window.open("https://your-demo-link.com", "_blank", "noopener,noreferrer")}
//                                 >
//                                     <GoVideo size={15} className="text-black dark:text-white" />
//                                 </TooltipTrigger>
//                                 <TooltipContent side="top" sideOffset={4}>
//                                     <p className="text-[12px] font-medium">Demo</p>
//                                 </TooltipContent>
//                             </Tooltip>

//                             {/* GitHub */}
//                             <Tooltip>
//                                 <TooltipTrigger
//                                     type="button"
//                                     aria-label="View on GitHub"
//                                     className={iconBtn}
//                                     onClick={() =>
//                                         window.open("https://github.com/SagarRawat24/Twin-Scalable-Chat-WebApp", "_blank", "noopener,noreferrer")
//                                     }
//                                 >
//                                     <FaGithub size={15} className="text-black dark:text-white " />
//                                 </TooltipTrigger>
//                                 <TooltipContent side="top" sideOffset={4}>
//                                     <p className="text-[12px] font-medium">GitHub</p>
//                                 </TooltipContent>
//                             </Tooltip>
//                         </div>
//                     </div>

//                     {/* discription */}
//                     <div className="h-fit w-full  ">

//                         <p className="text-sm font-light dark:opacity-60 ">Open source | Beautiful icons For React project. A modern, lightweight
//                           React icon library with beautiful SVG icons Built with React •
//                           Optimized for Production
//                         </p>

//                     </div>

//                     <div className=" space-x-2 h-fit w-full   opacity-90 dark:opacity-75  ">

//                          <Tooltip>
//                                 <TooltipTrigger
//                                     type="button"
//                                     aria-label="Nextjs"

//                                 >
//                                     <RiNextjsFill size={25} className="text-black dark:text-white" />
//                                 </TooltipTrigger>
//                                 <TooltipContent side="top" sideOffset={2}>
//                                     <p className="text-[12px] font-medium">Nextjs</p>
//                                 </TooltipContent>
//                             </Tooltip>



//                              <Tooltip>
//                                 <TooltipTrigger
//                                     type="button"
//                                     aria-label="Nextjs"

//                                 >
//                                     <FaNodeJs size={25} className="text-black dark:text-white" />
//                                 </TooltipTrigger>
//                                 <TooltipContent side="top" sideOffset={2}>
//                                     <p className="text-[12px] font-medium">Nodejs</p>
//                                 </TooltipContent>
//                             </Tooltip>





//                              <Tooltip>
//                                 <TooltipTrigger
//                                     type="button"
//                                     aria-label="Nextjs"

//                                 >
//                                     <SiExpress size={25} className="text-black dark:text-white" />
//                                 </TooltipTrigger>
//                                 <TooltipContent side="top" sideOffset={2}>
//                                     <p className="text-[12px] font-medium">Express js</p>
//                                 </TooltipContent>
//                             </Tooltip>



//                              <Tooltip>
//                                 <TooltipTrigger
//                                     type="button"
//                                     aria-label="Nextjs"

//                                 >
//                                     <BiLogoPostgresql size={25} className="text-black dark:text-white" />
//                                 </TooltipTrigger>
//                                 <TooltipContent side="top" sideOffset={2}>
//                                     <p className="text-[12px] font-medium">postgresql</p>
//                                 </TooltipContent>
//                             </Tooltip>



//                             <Tooltip>
//                                 <TooltipTrigger
//                                     type="button"
//                                     aria-label="Nextjs"

//                                 >
//                                     <TbBrandSocketIo size={25} className="text-black dark:text-white" />
//                                 </TooltipTrigger>
//                                 <TooltipContent side="top" sideOffset={2}>
//                                     <p className="text-[12px] font-medium">socketio</p>
//                                 </TooltipContent>
//                             </Tooltip>




//                              <Tooltip>
//                                 <TooltipTrigger
//                                     type="button"
//                                     aria-label="Nextjs"

//                                 >
//                                     <SiRedis size={22} className="text-black-90 dark:text-white" />
//                                 </TooltipTrigger>
//                                 <TooltipContent side="top" sideOffset={2}>
//                                     <p className="text-[12px] font-medium">Redis</p>
//                                 </TooltipContent>
//                             </Tooltip>






//                     </div>



//                 </div>








//             </motion.div>

//         </TooltipProvider>


//     );
// }









import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { GoVideo } from "react-icons/go";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export type TechItem = {
    name: string; // shown in tooltip
    icon: ReactNode; // e.g. <FaNodeJs />
};

export type ProjectCardProps = {
    image: string;
    name: string;
    description: string;
    githubLink: string;
    liveLink?: string;
    tech: TechItem[]; // max 6 are rendered
    /** Tailwind classes for the desktop image backdrop */
    imageBg?: string;
};

const iconBtn =
    "inline-flex items-center justify-center rounded-xs p-2 cursor-pointer " +
    "text-black dark:text-white transition-colors " +
    "hover:bg-black/7 dark:hover:bg-neutral-800";

const open = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

export default function ProjectCard({
    image,
    name,
    description,
    githubLink,
    liveLink,
    tech,
    imageBg = "bg-gradient-to-b from-gray-300 to-white dark:from-black dark:to-neutral-700",
}: ProjectCardProps) {
    return (
        <TooltipProvider>
            <motion.article
                className="
          my-2 flex w-full flex-col gap-3 rounded-sm   shadow-[0_8px_30px_rgb(0,0,0,0.12)] 
            dark:shadow-[1px_0_12px_rgba(255,255,255,0.04)]  p-3
           md:dark:border-neutral-800    dark:border-neutral-900
          md:flex-row md:gap-x-3 md:rounded-sm md:border-dashed
        "
            >
                {/* ---------- Image ---------- */}
                <div
                    className={`
            overflow-hidden rounded-sm  shadow-[0_3px_10px_rgb(0,0,0,0.2)]  bg-[#FFFFFF] p-2
             dark:bg-[#0A0A0A]
            md:h-45 md:w-1/2 md:rounded-sm md:p-4
            ${imageBg}
          `}
                >
                    <img
                        src={image}
                        alt={`${name} preview`}
                        loading="lazy"
                        className="aspect-video h-full w-full rounded-md object-cover object-top md:aspect-auto"
                    />
                </div>

                {/* ---------- Content ---------- */}
                <div className="flex flex-col gap-2 rounded-sm px-1 md:h-45 md:w-1/2 shadow-[0_3px_10px_rgb(0,0,0,0.2)] md:p-3 dark:md:border-neutral-800">
                    {/* Title row */}
                    <div className="flex w-full items-center justify-between">
                        <div className="flex items-center gap-2">
                            <h3 className="text-lg font-semibold md:font-medium">{name}</h3>


                        </div>

                        {/* Desktop-only action icons */}
                        <div className="hidden items-center gap-x-2 md:flex">
                            {liveLink && (
                                <Tooltip>
                                    <TooltipTrigger
                                        type="button"
                                        aria-label="Open live demo"
                                        className={iconBtn}
                                        onClick={() => open(liveLink)}
                                    >
                                        <GoVideo size={15} />
                                    </TooltipTrigger>
                                    <TooltipContent side="top" sideOffset={4}>
                                        <p className="text-[12px] font-medium">Demo</p>
                                    </TooltipContent>
                                </Tooltip>
                            )}

                            <Tooltip>
                                <TooltipTrigger
                                    type="button"
                                    aria-label="View on GitHub"
                                    className={iconBtn}
                                    onClick={() => open(githubLink)}
                                >
                                    <FaGithub size={15} />
                                </TooltipTrigger>
                                <TooltipContent side="top" sideOffset={4}>
                                    <p className="text-[12px] font-medium">GitHub</p>
                                </TooltipContent>
                            </Tooltip>
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm font-light leading-relaxed opacity-70 md:line-clamp-4">
                        {description}
                    </p>

                    {/* Tech + mobile links */}
                    <div className="mt-1 flex items-center justify-between gap-3 md:mt-auto md:justify-start">
                        <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 opacity-90 dark:opacity-75">
                            {tech.slice(0, 6).map((t) => (
                                <li key={t.name}>
                                    <Tooltip>
                                        <TooltipTrigger
                                            type="button"
                                            aria-label={t.name}
                                            className="cursor-default"
                                        >
                                            <span className="text-black dark:text-white [&>svg]:h-[20px] [&>svg]:w-[20px] md:[&>svg]:h-[22px] md:[&>svg]:w-[22px]">
                                                {t.icon}
                                            </span>
                                        </TooltipTrigger>
                                        <TooltipContent side="top" sideOffset={2}>
                                            <p className="text-[12px] font-medium">{t.name}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </li>
                            ))}
                        </ul>

                        {/* Mobile-only links */}
                        <div className="flex shrink-0 items-center gap-1 md:hidden">
                            <a
                                href={githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View on GitHub"
                                className={iconBtn}
                            >
                                <FaGithub size={16} />
                            </a>
                            <a
                                href={liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View on GitHub"
                                className={iconBtn}
                            >
                                <GoVideo size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </motion.article>
        </TooltipProvider>
    );
}

/* ------------------------------------------------------------------
   Usage
-------------------------------------------------------------------

import ProjectCard from "./ProjectShowcaseCard";
import { RiNextjsFill } from "react-icons/ri";
import { FaNodeJs } from "react-icons/fa";
import { SiExpress, SiRedis } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { TbBrandSocketIo } from "react-icons/tb";

<ProjectCard
  image="/sample.png"
  name="Twin"
  description="Scalable real-time chat app built with Socket.IO, Redis pub/sub and PostgreSQL."
  githubLink="https://github.com/SagarRawat24/Twin-Scalable-Chat-WebApp"
  liveLink="https://your-demo-link.com"
  tech={[
    { name: "Next.js", icon: <RiNextjsFill /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express", icon: <SiExpress /> },
    { name: "PostgreSQL", icon: <BiLogoPostgresql /> },
    { name: "Socket.IO", icon: <TbBrandSocketIo /> },
    { name: "Redis", icon: <SiRedis /> },
  ]}
/>
*/