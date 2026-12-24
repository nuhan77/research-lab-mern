import { useEffect, useLayoutEffect, useRef, useState } from "react";

type VisualState = "idle" | "saving" | "success";

type Props = {
  idleLabel: React.ReactNode;
  savingLabel?: React.ReactNode;
  saving: boolean;
  /** Set true briefly after a successful save to show the checkmark animation. */
  success?: boolean;
  disabled?: boolean;
  form?: string;
  className?: string;
};

export function SubmitButton({
  idleLabel,
  savingLabel = "Savingâ€¦",
  saving,
  success = false,
  disabled,
  form,
  className = "",
}: Props) {
  const [visual, setVisual] = useState<VisualState>("idle");
  const [showSuccess, setShowSuccess] = useState(false);
  const wasSaving = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const button = buttonRef.current;
    const label = labelRef.current;
    if (!button || !label) return;
    const measure = () => {
      button.style.setProperty("--submit-width", `${label.offsetWidth}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(label);
    return () => observer.disconnect();
  }, [idleLabel, savingLabel]);

  useEffect(() => {
    if (saving) {
      wasSaving.current = true;
      setShowSuccess(false);
      setVisual("saving");
      return;
    }

    if (wasSaving.current) {
      wasSaving.current = false;
      if (success) {
        setShowSuccess(true);
        setVisual("success");
        return;
      }
    }

    setVisual("idle");
  }, [saving, success]);

  useEffect(() => {
    if (!showSuccess) return;
    const timer = window.setTimeout(() => {
      setShowSuccess(false);
      setVisual("idle");
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [showSuccess]);


  return (
    <button
      ref={buttonRef}
      type="submit"
      form={form}
      disabled={disabled || saving}
      data-state={visual}
      aria-busy={visual === "saving"}
      className={[
        "group relative grid h-10 w-[var(--submit-width,auto)] items-center justify-center overflow-hidden rounded-lg border-0 px-0 py-0 font-medium text-white",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]",
        "disabled:cursor-not-allowed",
        "data-[state=idle]:bg-[var(--accent-primary)] data-[state=idle]:hover:opacity-90",
        "data-[state=saving]:w-10 data-[state=saving]:bg-[var(--accent-primary)]",
        "data-[state=success]:w-10 data-[state=success]:bg-[var(--accent-primary)]",
        "motion-safe:[transition:width_.45s_cubic-bezier(.65,0,.35,1),background-color_.25s_ease,opacity_.2s_ease,transform_.2s_cubic-bezier(.16,1,.3,1)]",
        "data-[state=idle]:active:[transform:scale(.98)]",
        !saving && visual === "idle" && disabled ? "opacity-50" : "",
        className,
      ].join(" ")}
    >
      <span
        ref={labelRef}
        className="col-start-1 row-start-1 justify-self-center whitespace-nowrap px-4 py-2 text-sm leading-none [grid-area:1/1] group-data-[state=saving]:opacity-0 group-data-[state=saving]:[transform:scale(.9)] group-data-[state=saving]:[filter:blur(2px)] group-data-[state=success]:opacity-0 group-data-[state=success]:[transform:scale(.9)] group-data-[state=success]:[filter:blur(2px)] motion-safe:[transition:opacity_.2s_ease_.15s,filter_.2s_ease_.15s,transform_.35s_cubic-bezier(.16,1,.3,1)_.1s] motion-safe:group-data-[state=saving]:[transition-duration:.15s] motion-safe:group-data-[state=saving]:[transition-delay:0s] motion-safe:group-data-[state=success]:[transition-duration:.15s] motion-safe:group-data-[state=success]:[transition-delay:0s]"
      >
        {visual === "saving" ? savingLabel : idleLabel}
      </span>

      <span
        className="col-start-1 row-start-1 block h-4 w-4 justify-self-center opacity-0 [grid-area:1/1] [transform:scale(.5)] group-data-[state=saving]:opacity-100 group-data-[state=saving]:[transform:scale(1)] motion-safe:[transition:opacity_.18s_ease,transform_.28s_cubic-bezier(.16,1,.3,1)] motion-safe:group-data-[state=saving]:[transition-delay:.22s]"
        aria-hidden="true"
      >
        <svg className="block h-full w-full animate-spin [animation-duration:.85s]" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="10" cy="10" r="8.5" strokeOpacity="0.25" />
          <circle cx="10" cy="10" r="8.5" strokeLinecap="round" strokeDasharray="14 53.4" />
        </svg>
      </span>

      <svg
        className="col-start-1 row-start-1 block h-[18px] w-[18px] justify-self-center opacity-0 [grid-area:1/1] [stroke-dasharray:1] [stroke-dashoffset:1] group-data-[state=success]:opacity-100 group-data-[state=success]:[stroke-dashoffset:0] motion-safe:[transition:opacity_.18s_ease,stroke-dashoffset_.35s_cubic-bezier(.65,0,.35,1)] motion-safe:group-data-[state=success]:[transition-delay:.1s]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
      </svg>
    </button>
  );
}
