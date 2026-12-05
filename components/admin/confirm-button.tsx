"use client";

import type { ButtonHTMLAttributes } from "react";

type ConfirmButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  message: string;
};

/** Submit button that asks for confirmation first (used for deletes). */
export function ConfirmButton({ message, onClick, ...props }: ConfirmButtonProps) {
  return (
    <button
      {...props}
      onClick={(event) => {
        if (!window.confirm(message)) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      type="submit"
    />
  );
}
