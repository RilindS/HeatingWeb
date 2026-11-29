/** Responsive project photo: intrinsic size prevents layout shift, srcSet keeps mobile payloads small. */
export default function Photo({ image, sizes = '100vw', priority = false, className = '', alt, ...rest }) {
  return (
    <img
      className={className}
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt ?? image.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchpriority: 'high' } : {})}
      {...rest}
    />
  );
}
