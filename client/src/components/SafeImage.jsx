import { useState } from 'react';

// Renders a remote image and falls back to a simple letter tile
// when the image fails to load (so a broken link never breaks the UI).
const SafeImage = ({ src, alt, className }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const initial = alt ? alt.charAt(0).toUpperCase() : '?';
    return (
      <div className={`image-fallback ${className || ''}`} aria-label={alt}>
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
};

export default SafeImage;