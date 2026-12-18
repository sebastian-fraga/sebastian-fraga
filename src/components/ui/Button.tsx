import type { ReactNode } from "react";
import {
    buttonClasses,
    primaryButtonClasses,
    secondaryButtonClasses,
} from "../../utils/projectClasses";

interface AnchorButtonProps {
    type: "anchor";
    href: string;
    target?: "_blank";
    children?: ReactNode;
    classType: "primary" | "secondary";
}

interface NativeButtonProps {
    type: "button";
    onClick?: () => void;
    children?: ReactNode;
    classType: "primary" | "secondary";
}

type ButtonProps = AnchorButtonProps | NativeButtonProps;

export default function Button(props: ButtonProps) {
    const variantClasses =
        props.classType === "primary"
            ? primaryButtonClasses
            : secondaryButtonClasses;

    const className = `${buttonClasses} ${variantClasses}`;

    if (props.type === "anchor") {
        return (
            <a
                href={props.href}
                target={props.target}
                rel="noopener noreferrer"
                className={className}
            >
                {props.children}
            </a>
        );
    }

    return (
        <button onClick={props.onClick} className={className}>
            {props.children}
        </button>
    );
}
