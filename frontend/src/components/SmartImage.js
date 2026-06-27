import { useState } from "react";

// Tries primary src, then fallback on error. Hides broken images gracefully.
export default function SmartImage({ src, fallback, alt, className, ...rest }) {
  const [current, setCurrent] = useState(src);
  const [errored, setErrored] = useState(false);
  return (
    <img
      src={current}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (!errored && fallback) {
          setErrored(true);
          setCurrent(fallback);
        }
      }}
      {...rest}
    />
  );
}
