import { ArrowRight } from "lucide-react";

interface PrimaryButtonProps {
    text: string;
}

export default function PrimaryButton({
    text,
}: PrimaryButtonProps) {
    return (
        <button
            className="
      group
      flex
      items-center
      gap-2
      rounded-full
      bg-[var(--primary)]
      px-7
      py-3
      font-semibold
      text-white
      transition-all
      duration-300
      hover:scale-105
      hover:shadow-[0_0_30px_rgba(230,57,70,0.45)]
      active:scale-95
      "
        >
            {text}

            <ArrowRight
                size={18}
                className="
        transition-transform
        duration-300
        group-hover:translate-x-1
        "

            />
        </button>
    );
}