import TextBase from "./TextBase";
import IconBase from "./IconBase";

const baseClasses = "inline-flex items-center rounded-full";

const variantClasses = {
  default: "bg-gray-700",
  primary: "bg-yellow-500",
  muted: "bg-gray-800",
  danger: "bg-red-600",
};

const sizeClasses = {
  sm: "px-2 py-0.5",
  md: "px-3 py-1",
};

const textColor = {
  default: "primary",
  primary: "primary",
  muted: "muted",
  danger: "primary",
};

function BadgeBase({
  children,
  variant = "default",
  size = "md",
  icon,
  className = "",
}) {
  return (
    <span
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {icon && (
        <IconBase size="sm" className="mr-1">
          {icon}
        </IconBase>
      )}

      <TextBase as="span" size="sm" weight="medium" color={textColor[variant]}>
        {children}
      </TextBase>
    </span>
  );
}

export default BadgeBase;
