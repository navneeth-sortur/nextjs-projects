interface TagProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  variant?: "label" | "filter";
}

export default function Tag({
  label,
  active = false,
  onClick,
  variant = "label"
}: TagProps) {
  if (variant === "label") {
    return (
      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs">
        #{label}
      </span>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-sm ${
        active ? "bg-gray-900 text-white" : "border hover:bg-gray-50"
      }`}
    >
      #{label}
    </button>
  );
}
