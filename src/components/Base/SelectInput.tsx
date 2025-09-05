import React from "react";

type SelectInputProps = {
  label?: string;
  options: { label: string; value: string }[];
  error?: string;
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export const SelectInput = React.forwardRef<HTMLSelectElement, SelectInputProps>(
  ({ label, options, error, ...props }, ref) => {
    return (
      <div className="flex flex-col w-full">
        {label && <label className="mb-1 text-neonCyan font-medium">{label}</label>}
        <select
          ref={ref}
          {...props}
          className={`px-3 py-2 rounded bg-cyberBg border ${
            error ? "border-red-500" : "border-neonCyan"
          } focus:outline-none focus:ring-2 ${
            error ? "focus:ring-red-500" : "focus:ring-neonCyan"
          } text-cyberText`}
        >
          <option value="">Select city</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <span className="mt-1 text-red-500 text-sm">{error}</span>}
      </div>
    );
  }
);

SelectInput.displayName = "SelectInput";
