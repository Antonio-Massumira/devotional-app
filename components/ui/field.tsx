import { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export function TextField({ label, className = "", ...props }: FieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-church-text">
      {label}
      <input
        className={`rounded-md border border-church-primary/25 bg-white px-3 py-2 text-sm text-church-text outline-none ring-church-accent transition focus:ring-2 ${className}`}
        {...props}
      />
    </label>
  );
}

export function TextAreaField({ label, className = "", ...props }: TextareaProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-church-text">
      {label}
      <textarea
        className={`min-h-28 rounded-md border border-church-primary/25 bg-white px-3 py-2 text-sm text-church-text outline-none ring-church-accent transition focus:ring-2 ${className}`}
        {...props}
      />
    </label>
  );
}
