import React from 'react'
import ImageBase from './ImageBase'

function PosterBase({
  src,
  alt = "",
  fallBack,
  className = "",
}) {
  return (
    <div 
    className={`
      relative
      aspect-[2/3]
      overflow-hidden
      rounded-lg
      shadow-md
      transition-transform
      duration-300
      hover:scale-[1.03]
      ${className}
      `}
      >
      <ImageBase
      src={src}
      alt={alt}
      fallback={fallBack}
      />
      </div>
  )
}

export default PosterBase;