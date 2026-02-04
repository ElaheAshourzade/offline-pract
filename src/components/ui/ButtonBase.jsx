import TextBase from "./TextBase";

const baseClasses =
  "inline-flex items-center justify-center rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

const variantClasses = {
  primary: "bg-yellow-500 hover:bg-yellow-600 text-black focus:ring-yellow-500",
  secondary: "bg-gray-700 hover:bg-gray-600 text-white focus:ring-gray-600",
  danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-600",
};

const sizeClasses = {
  sm: "px-3 py-1.5",
  md: "px-4 py-2",
  lg: "px-6 py-3",
};

function ButtonBase({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  type = "button",
  className = "",
}) {
  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed"
    : "cursor-pointer";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabledClasses}
        ${className}
      `}
    >
      <TextBase as="span" size="base" weight="medium">
        {children}
      </TextBase>
    </button>
  );
}

export default ButtonBase;
