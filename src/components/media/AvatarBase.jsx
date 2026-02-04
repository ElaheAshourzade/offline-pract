import React from 'react'
import ImageBase from './ImageBase'

const sizeClasses = {
  sm: "w-10 h-10",
  md: "w-14 h-14",
  lg: "w-20 h-20",
}

function AvatarBase({
  src,
  alt = "",
  size = "md",
  fallback,
  className = "",
}) {


  return (
    <div
    className={`
      relative
      aspect-square
      overflow-hidden
      rounded-full
      bg-gray-800
      ${sizeClasses[size]}
      ${className}
      `}
    >
      <ImageBase
      src={src}
      alt={alt}
      fallback={fallback}
      />
    </div>
  )
}

export default AvatarBase;