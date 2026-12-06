"use client";

import { useId, type TextareaHTMLAttributes } from "react";
import { Field } from "./Field";
import { fieldClass } from "./field-styles";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
}

export function TextArea({ label, hint, id, className = "", rows = 4, ...props }: TextAreaProps) {
  const autoId = useId();
  const areaId = id ?? autoId;

  return (
    <Field label={label} htmlFor={areaId} hint={hint}>
      <textarea
        id={areaId}
        rows={rows}
        className={`${fieldClass} resize-none ${className}`}
        {...props}
      />
    </Field>
  );
}
