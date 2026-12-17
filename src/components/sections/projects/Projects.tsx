import { useCallback, useEffect, useRef, useState } from "react";

import { projects } from "../../../data/projects";
import SwipeArrows from "../../ui/SwipeArrows";
import ProjectCard from "./ProjectCard";

export default function Projects() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const [prevDisabled, setPrevDisabled] = useState(true);
    const [nextDisabled, setNextDisabled] = useState(false);

    const updateArrows = useCallback(() => {
        const container = scrollRef.current;

        if (!container) return;

        setPrevDisabled(container.scrollLeft <= 1);

        setNextDisabled(
            container.scrollLeft + container.clientWidth >=
                container.scrollWidth - 20,
        );
    }, []);

    const scroll = (direction: number) => {
        const container = scrollRef.current;

        if (!container) return;

        const cards = container.querySelectorAll("article");
        const firstCard = cards[0];
        const secondCard = cards[1];

        if (!firstCard) return;

        const gap = secondCard
            ? secondCard.getBoundingClientRect().left -
              firstCard.getBoundingClientRect().right
            : 0;

        const step = firstCard.getBoundingClientRect().width + gap;

        container.scrollBy({
            left: step * direction,
            behavior: "smooth",
        });
    };

    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollStart = useRef(0);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        const container = scrollRef.current;

        if (!container || e.button !== 0) return;

        isDragging.current = true;
        startX.current = e.pageX;
        scrollStart.current = container.scrollLeft;

        container.classList.add("cursor-grabbing");
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const container = scrollRef.current;

        if (!container || !isDragging.current) return;

        e.preventDefault();

        const distance = e.pageX - startX.current;

        container.scrollLeft = scrollStart.current - distance;
    };

    const handleMouseUp = () => {
        isDragging.current = false;
        scrollRef.current?.classList.remove("cursor-grabbing");
    };

    useEffect(() => {
        const container = scrollRef.current;

        if (!container) return;

        updateArrows();

        container.addEventListener("scroll", updateArrows);
        window.addEventListener("resize", updateArrows);

        return () => {
            container.removeEventListener("scroll", updateArrows);
            window.removeEventListener("resize", updateArrows);
        };
    }, [updateArrows]);

    return (
        <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
                <h2 className="text-slate-800 text-5xl mb-6 tracking-tighter">
                    Mis proyectos
                </h2>

                <SwipeArrows
                    onPrev={() => scroll(-1)}
                    onNext={() => scroll(1)}
                    prevDisabled={prevDisabled}
                    nextDisabled={nextDisabled}
                />
            </div>

            <div
                ref={scrollRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                className="projects-scroll -my-12 flex w-full items-stretch justify-start gap-15 overflow-x-auto scroll-smooth snap-x snap-mandatory py-12 cursor-grab select-none"
            >
                {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
        </section>
    );
}
