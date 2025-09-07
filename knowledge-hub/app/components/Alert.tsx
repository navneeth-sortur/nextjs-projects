interface AlertProps {
  message: string;
  type: "success" | "error";
}

export default function Alert({ message, type }: AlertProps) {
  return (
    <p
      className={`text-sm ${
        type === "success" ? "text-green-600" : "text-red-600"
      }`}
    >
      {message}
    </p>
  );
}
