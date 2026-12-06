"use client";

import { useId, type InputHTMLAttributes } from "react";
import { Field } from "./Field";
import { fieldClass } from "./field-styles";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
}

export function Input({ label, hint, id, className = "", ...props }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <Field label={label} htmlFor={inputId} hint={hint}>
      <input id={inputId} className={`${fieldClass} ${className}`} {...props} />
    </Field>
  );
}
