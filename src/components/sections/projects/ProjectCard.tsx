import {
    motion,
    useAnimation,
    useInView,
    useReducedMotion,
} from "framer-motion";
import { useEffect, useRef } from "react";

import type { Project } from "../../../types/projects";
import { getReadableTextColor } from "../../../utils/readable-colors";

import { IconArrowUpRight } from "@tabler/icons-react";

import { techIcons } from "../../icons/tech-stack";
import Button from "../../ui/Button";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    const PROJECT_PATH = `/images/projects/${project.slug}`;
    const ICON_URL = `${PROJECT_PATH}/icon.webp`;
    const PROJECT_IMAGE = `${PROJECT_PATH}/preview.webp`;

    const imageRef = useRef<HTMLImageElement>(null);
    const isInView = useInView(imageRef, { amount: 0.3 });
    const controls = useAnimation();
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        controls.start(
            shouldReduceMotion
                ? {
                      opacity: isInView ? 1 : 0,
                      rotate: 0,
                      rotateX: 0,
                      x: 0,
                      scale: 1,
                  }
                : isInView
                  ? {
                        opacity: 1,
                        rotate: 0,
                        rotateX: 0,
                        x: 0,
                        scale: 1,
                        transition: {
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        },
                    }
                  : {
                        opacity: 0,
                        rotate: -15,
                        rotateX: 3,
                        x: -80,
                        scale: 0.95,
                        transition: {
                            duration: 0.5,
                            ease: [0.4, 0, 1, 1],
                        },
                    },
        );
    }, [isInView, controls, shouldReduceMotion]);

    return (
        <article
            className="w-full max-w-4xl min-h-110 rounded-3xl p-12 flex flex-col shrink-0 bg-(--accent-color) text-(--text-color) relative overflow-hidden snap-center shadow-lg shadow-(color:--accent-color)/40"
            style={
                {
                    "--accent-color": project.accentColor,
                    "--text-color": getReadableTextColor(project.accentColor),
                } as React.CSSProperties
            }
        >
            <div className="flex flex-col items-start gap-8 flex-1 md:max-w-1/2">
                <div className="flex flex-wrap items-center gap-3">
                    {project.techStack.map((tech) => {
                        const Icon = techIcons[tech];

                        if (!Icon) return null;

                        return (
                            <Icon
                                className="size-6 **:fill-current "
                                key={tech}
                            />
                        );
                    })}
                </div>

                <div className="flex flex-col gap-4 mt-auto">
                    <div className="flex items-center gap-4">
                        {project.extraInfo?.map((info) => (
                            <span key={info}>{info}</span>
                        ))}

                        {project.featuredInfo?.map((featuredInfo) => (
                            <span
                                key={featuredInfo}
                                className="font-bold bg-(--text-color) text-(--accent-color) rounded-lg px-3 py-1"
                            >
                                {featuredInfo}
                            </span>
                        ))}
                    </div>

                    <div className="text-5xl font-bold flex items-center gap-4">
                        <img
                            src={ICON_URL}
                            alt={`Icono de ${project.name}`}
                            className="rounded-xl w-12 h-auto shadow-xl shadow-(color:--text-color)/20 drag-none"
                        />
                        <h3>{project.name}</h3>
                    </div>

                    <div className="text-lg">
                        <p className="max-w-120 text-balance h-[3lh] line-clamp-3 text-(--text-color)/85">
                            {project.description}
                        </p>
                    </div>
                </div>

                <div className="text-sm flex items-center gap-3">
                    <Button
                        type="anchor"
                        classType="secondary"
                        href={`/projects/${project.slug}`}
                    >
                        Más información
                    </Button>

                    <Button
                        type="anchor"
                        classType="primary"
                        href={project.link}
                        target="_blank"
                    >
                        Ver proyecto
                        <IconArrowUpRight
                            size={20}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </Button>
                </div>
            </div>

            <motion.img
                ref={imageRef}
                src={PROJECT_IMAGE}
                alt={`Vista previa de ${project.name}`}
                loading="lazy"
                decoding="async"
                onError={(e) => (e.currentTarget.style.display = "none")}
                initial={{
                    opacity: 0,
                    rotate: 15,
                    rotateX: -3,
                    x: 80,
                    scale: 0.95,
                }}
                animate={controls}
                className="hidden md:block absolute bottom-0 right-0 w-[46%] h-[70%] object-cover object-top-left rounded-tl-2xl shadow-2xl shadow-black/30 origin-bottom-right drag-none"
            />
        </article>
    );
}
