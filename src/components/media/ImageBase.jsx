import React from "react";
import { useState } from "react";

function ImageBase({
  src,
  alt = "",
  fallback,
  className = "",
  loadingClassName = "",
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const showFallback = hasError && fallback;

  return (
    <div className="relative overflow-hidden">
      {/* Placeholder */}
      {!isLoaded && !showFallback && (
        <div
          className={`bg-gray-800
          animate-pulse
          w-full
          h-full
          ${loadingClassName}
          `}
        />
      )}
      {/* Image */}
      {!showFallback && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`
          w-full
          h-full
          object-cover
          transition-opacity
          duration-300
          ${isLoaded ? "opacity-100" : "opacity-0"}
          ${className}
          `}
        />
      )}

      {/* fALLBACK */}

      {showFallback && (
        <img 
        src={fallback}
        alt="fallback"
        className= {`
          w-full
          h-full
          object-cover
          ${className}
          `}
          />
      )}
      
    </div>
  );
}

export default ImageBase;
