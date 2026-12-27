import { useState } from "react";
import { fmt } from "../../data/usePlans";
export function Amount({
  label,
  value,
  change,
  invalid = false,
}: {
  label: string;
  value: number;
  change: (n: number) => void;
  invalid?: boolean;
}) {
  const [raw, setRaw] = useState<string | null>(null);
  return (
    <span className="amount-input">
      <input
        inputMode="numeric"
        aria-label={label}
        aria-invalid={invalid}
        value={raw ?? fmt(value)}
        onFocus={(e) => {
          e.target.select();
        }}
        onClick={(e) => {
          if (e.currentTarget.value === "0") e.currentTarget.select();
        }}
        onChange={(e) => {
          const s = e.target.value.replace(/[\s₽]/g, "");
          if (/^\d{0,9}$/.test(s)) {
            setRaw(s);
            change(Number(s));
          }
        }}
        onBlur={() => setRaw(null)}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
      />
      <span className="rub">₽</span>
    </span>
  );
}
