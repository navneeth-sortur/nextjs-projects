interface FormFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}

export default function FormField({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  type = "text",
  inputMode
}: FormFieldProps) {
  return (
    <div className="flex flex-col">
      <label className="mb-1 text-sm">{label}</label>
      <input
        className="rounded-lg border px-3 py-2 outline-none focus:ring"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        required={required}
        type={type}
        inputMode={inputMode}
      />
    </div>
  );
}
