"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

type Props = {
  activeLetter?: string;
  availableLetters: Set<string>;
  onLetterClick: (letter: string) => void;
  className?: string;
};

export function BrandAlphabetFilter({
  activeLetter,
  availableLetters,
  onLetterClick,
  className,
}: Props) {
  const tb = useTranslations("brandedProducts");

  return (
    <nav aria-label={tb("alphabetFilter")} className={cn("flex flex-wrap gap-1", className)}>
      {LETTERS.map((letter) => {
        const available = availableLetters.has(letter);
        const active = activeLetter === letter;
        return (
          <button
            key={letter}
            type="button"
            disabled={!available}
            onClick={() => onLetterClick(letter)}
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded text-xs font-semibold transition-colors",
              active
                ? "bg-secondary text-white"
                : available
                  ? "text-muted hover:bg-surface-muted hover:text-primary"
                  : "cursor-default text-muted/30"
            )}
            aria-pressed={active}
          >
            {letter}
          </button>
        );
      })}
    </nav>
  );
}
