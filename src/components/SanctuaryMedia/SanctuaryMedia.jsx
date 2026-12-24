import { useState } from 'react';
import { IMAGE_MANIFEST } from '../../data/imageManifest.js';
import styles from './SanctuaryMedia.module.css';

/**
 * Resolves exact image asset paths from `public/image/` via build-synced IMAGE_MANIFEST
 * so SSR HTML & client hydration match seamlessly with zero 404 image roundtrips.
 */
export function SanctuaryMedia({
  baseName,
  fallbackBaseName,
  alt,
  aspectRatio,
  objectPosition = 'center center',
  priority = false,
  className = '',
  imgClassName = '',
  placeholderLabel,
  placeholderTone = 'stone',
  gsapParallax = false,
  children,
}) {
  const [didError, setDidError] = useState(false);

  const primarySrc = IMAGE_MANIFEST[baseName] || null;
  const fallbackSrc = fallbackBaseName ? IMAGE_MANIFEST[fallbackBaseName] || null : null;
  const resolvedSrc = primarySrc || fallbackSrc;
  const showImage = Boolean(resolvedSrc) && !didError;

  const toneClass =
    placeholderTone === 'hero'
      ? styles.toneHero
      : placeholderTone === 'warm'
        ? styles.toneWarm
        : styles.toneStone;

  return (
    <div
      className={`${styles.frame} ${toneClass} ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {showImage ? (
        <img
          src={resolvedSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setDidError(true)}
          className={`${styles.image} ${imgClassName}`}
          style={{ objectPosition }}
          data-gsap={gsapParallax ? 'parallax' : undefined}
        />
      ) : (
        <div
          className={styles.placeholder}
          role="img"
          aria-label={alt}
          data-gsap={gsapParallax ? 'parallax' : undefined}
        >
          <div className={styles.placeholderBadge}>
            <span className={styles.placeholderCode}>GAUSEVA // IMAGE SLOT</span>
            <span className={styles.placeholderPath}>
              {placeholderLabel || `public/image/${baseName}.(webp|jpg|png)`}
            </span>
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
