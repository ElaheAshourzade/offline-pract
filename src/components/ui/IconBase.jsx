import React from "react";

const sizeClasses = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

const colorClasses = {
  primary: "text-white",
  muted: "text-gray-400",
  danger: "text-red-500",
  inherit: "text-current",
};

function IconBase({
  children,
  size = "md",
  color = "inherit",
  className = "",
  ariaLabel,
}) {
  return (
    <span
      role="img"
      aria-label={ariaLabel}
      className={`
      inline-flex
      items-center
      justify-center
      ${sizeClasses[size]}
      ${colorClasses[color]}
      ${className}
      `}
    >
      {children}
    </span>
  );
}

export default IconBase;
