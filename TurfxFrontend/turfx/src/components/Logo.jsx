/** Brand logo. Uses the supplied TurfX emblem + wordmark (public/turfx-logo.png). */
export default function Logo({ light = false }) {
  return (
    <a href="#home" className={`logo ${light ? 'logo--light' : ''}`} aria-label="TurfX home">
      <img
        className="logo__img"
        src="/turfx-logo.png"
        alt="TurfX — Play, Book, Enjoy"
        width="420"
        height="370"
        decoding="async"
      />
    </a>
  );
}
