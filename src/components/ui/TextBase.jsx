import React from "react";
const sizeClasses = {
  sm: "text-sm",
  base: "TextBase",
  lg: "text-lg",
  xl: "text-xl",
};

const weightClasses = {
  normal: "font-normal",
  medium: "font-medium",
  bold: "font-bold",
};

const ColorClasses = {
  primary: "text-weight",
  muted: "text-gray-400",
  danger: "text-red-500",
};

function TextBase({
  children,
  as = "p",
  size = "base",
  weight = "normal",
  color = "primary",
  className = "",
}) {
  const Component = as;

  return (
    <Component
      className={`
      ${sizeClasses[size]}
      ${weightClasses[weight]}
      ${ColorClasses[color]}
      leading-relaxed
      ${className}
      `}
    >
      {children}
    </Component>
  );
}

export default TextBase;
