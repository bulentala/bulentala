const css = `
  :root {
    --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
    --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* h1 — first-time entrance, rare occasion, allowed to breathe */
  .h1-enter {
    opacity: 0;
    transform: translateY(8px);
    animation: h1Enter 500ms var(--ease-out) forwards;
  }
  @keyframes h1Enter {
    to { opacity: 1; transform: translateY(0); }
  }

  /* Row date — color transition, hover gated */
  .article-link .row-date {
    transition: color 140ms var(--ease-default);
  }

  /* Row arrow — slide + fade, strong ease-out */
  .article-link .row-arrow {
    opacity: 0;
    transform: translateX(-4px);
    transition: transform 140ms var(--ease-out), opacity 140ms var(--ease-out);
  }

  /* Row press feedback */
  .article-link {
    transition: transform 160ms var(--ease-out);
  }
  .article-link:active {
    transform: scale(0.995);
  }

  @media (hover: hover) and (pointer: fine) {
    .article-link:hover .row-date { color: #111; }
    .article-link:hover .row-arrow {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .h1-enter {
      animation: h1Fade 250ms ease forwards;
      transform: none;
    }
    @keyframes h1Fade {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .article-link .row-arrow {
      transform: none;
      transition: opacity 140ms ease;
    }
    .article-link:hover .row-arrow { transform: none; }
    .article-link { transition: none; }
    .article-link:active { transform: none; }
  }
`;

export default function PageStyles() {
  return <style>{css}</style>;
}
