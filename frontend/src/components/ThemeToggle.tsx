import { Moon, Sun } from "lucide-react";
import { flushSync } from "react-dom";
import { useTheme } from "@/hooks/useTheme";

type Theme = "light" | "dark";

const viewTransitionCss = `
:root[data-theme-switch]::view-transition-old(root),
:root[data-theme-switch]::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}`;

const wipes: Record<Theme, string[]> = {
  // Light sweeps in from the bottom-right corner.
  light: [
    "polygon(171% 50%, 50% 171%, 50% 171%, 171% 50%)",
    "polygon(171% 50%, 50% 171%, -50% 71%, 50% -71%)",
  ],
  // Dark sweeps in from the top-left corner.
  dark: [
    "polygon(50% -71%, -50% 71%, -50% 71%, 50% -71%)",
    "polygon(50% -71%, -50% 71%, 50% 171%, 171% 50%)",
  ],
};

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let switchCount = 0;

function switchThemeWithWipe(next: Theme, apply: (theme: Theme) => void) {
  const root = document.documentElement;

  if (typeof document.startViewTransition !== "function" || reducedMotion()) {
    apply(next);
    return;
  }

  const id = String(++switchCount);
  root.dataset.themeSwitch = id;

  const transition = document.startViewTransition(() => {
    flushSync(() => apply(next));
  });

  transition.ready
    .then(() => {
      root.animate(
        { clipPath: wipes[next] },
        {
          duration: 700,
          easing: "cubic-bezier(.4, 0, .2, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {});

  transition.finished
    .catch(() => {})
    .finally(() => {
      if (root.dataset.themeSwitch === id) delete root.dataset.themeSwitch;
    });
}

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const next: Theme = theme === "dark" ? "light" : "dark";

  const handleToggle = () => {
    switchThemeWithWipe(next, setTheme);
  };

  return (
    <>
      <style>{viewTransitionCss}</style>
      <button
        type="button"
        onClick={handleToggle}
        className={
          className ??
          "relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
        }
        aria-label={`Switch to ${next} mode`}
        title={`Switch to ${next} mode`}
      >
        <span className="relative grid size-5" aria-hidden="true">
          <Sun
            className="col-start-1 row-start-1 size-5 transition-[opacity,transform] duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none"
            style={{
              opacity: theme === "dark" ? 1 : 0,
              transform:
                theme === "dark"
                  ? "rotate(0deg) scale(1)"
                  : "rotate(90deg) scale(0.5)",
            }}
            strokeWidth={1.8}
          />
          <Moon
            className="col-start-1 row-start-1 size-5 transition-[opacity,transform] duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none"
            style={{
              opacity: theme === "light" ? 1 : 0,
              transform:
                theme === "light"
                  ? "rotate(0deg) scale(1)"
                  : "rotate(-90deg) scale(0.5)",
            }}
            strokeWidth={1.8}
          />
        </span>
      </button>
    </>
  );
}
