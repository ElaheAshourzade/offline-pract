import React from "react";

const spacingClasses = {
  sm: "my-2",
  md: "my-4",
  lg: "my-6",
};

function DividerHorizontal({ spacing = "md", className = "" }) {
  return (
    <div
      className={`
      w-full
      border-t
      border-gray-700
      ${spacingClasses[spacing]}
      ${className}
      `}
    />
  );
}

export default DividerHorizontal;
