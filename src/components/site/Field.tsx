import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Props = { label: string; error?: string; className?: string } & (
  | ({ multiline?: false } & Omit<ComponentProps<"input">, "className">)
  | ({ multiline: true } & Omit<ComponentProps<"textarea">, "className">)
);

/** A labelled text field with its error message tied to it for screen readers. */
export function Field({ label, error, className, multiline, ...rest }: Props) {
  const id = useId();
  const shared = { id, className: "input", "aria-invalid": !!error, "aria-describedby": `${id}-error` };
  return (
    <div className={cn("field", className)}>
      <label className="label" htmlFor={id}>{label}</label>
      {multiline
        ? <textarea {...shared} {...(rest as ComponentProps<"textarea">)} />
        : <input {...shared} {...(rest as ComponentProps<"input">)} />}
      <p className="field-error" id={`${id}-error`}>{error}</p>
    </div>
  );
}
