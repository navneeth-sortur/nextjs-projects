interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md";
}

export default function Button({
  children,
  variant = "secondary",
  size = "sm",
  className = "",
  ...props
}: ButtonProps) {
  const base = "rounded-lg font-medium transition-colors";
  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base"
  };
  const variants = {
    primary: "bg-gray-900 text-white hover:bg-black",
    secondary: "border hover:bg-gray-50",
    danger: "border text-red-600 hover:bg-red-50",
    ghost: "hover:bg-gray-100"
  };

  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
