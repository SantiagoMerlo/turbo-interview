import React from "react";

type TextInputProps = {
  label?: string;
  placeholder?: string;
  error?: string;
  type?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  ({ label, placeholder, error, type = "text", ...props }, ref) => {
    return (
      <div className="flex flex-col w-full">
        {label && <label className="mb-1 text-neonCyan font-medium">{label}</label>}
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          {...props}
          className={`px-3 py-2 rounded bg-cyberBg border ${
            error ? "border-red-500" : "border-neonCyan"
          } focus:outline-none focus:ring-2 ${
            error ? "focus:ring-red-500" : "focus:ring-neonCyan"
          } text-cyberText`}
        />
        {error && <span className="mt-1 text-red-500 text-sm">{error}</span>}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";
