import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";

interface SwipeArrowsProps {
    onPrev: () => void;
    onNext: () => void;
    prevDisabled: boolean;
    nextDisabled: boolean;
}

export default function SwipeArrows({
    onPrev,
    onNext,
    prevDisabled,
    nextDisabled,
}: SwipeArrowsProps) {
    const buttonClasses =
        "relative z-50 size-9 flex items-center justify-center border rounded-full transition-colors duration-300 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer enabled:active:scale-90";

    return (
        <div className="flex items-center gap-4">
            <button
                type="button"
                onClick={onPrev}
                disabled={prevDisabled}
                aria-label="Proyectos anteriores"
                className={`${buttonClasses} bg-black text-white enabled:hover:bg-white enabled:hover:text-black`}
            >
                <IconArrowLeft size={22} />
            </button>

            <button
                type="button"
                onClick={onNext}
                disabled={nextDisabled}
                aria-label="Proyectos siguientes"
                className={`${buttonClasses} bg-white text-black enabled:hover:bg-black enabled:hover:text-white`}
            >
                <IconArrowRight size={22} />
            </button>
        </div>
    );
}
