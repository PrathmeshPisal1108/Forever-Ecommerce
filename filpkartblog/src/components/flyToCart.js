export const animateFlyToCart = (sourceEl, imageSrc) => {
  try {
    if (typeof window === "undefined" || !sourceEl || !imageSrc) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cartTarget = document.getElementById("navbar-cart-icon");
    if (!cartTarget) return;

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = cartTarget.getBoundingClientRect();
    if (!srcRect.width || !dstRect.width) return;

    const flyer = document.createElement("img");
    flyer.src = imageSrc;
    flyer.alt = "";
    flyer.setAttribute("aria-hidden", "true");
    Object.assign(flyer.style, {
      position: "fixed",
      left: `${srcRect.left + srcRect.width / 2 - 22}px`,
      top: `${srcRect.top + srcRect.height / 2 - 22}px`,
      width: "44px",
      height: "44px",
      objectFit: "contain",
      borderRadius: "10px",
      background: "#ffffff",
      boxShadow: "0 10px 25px rgba(37, 99, 235, 0.28)",
      border: "1px solid rgba(37, 99, 235, 0.35)",
      zIndex: "9998",
      pointerEvents: "none",
      transition:
        "transform 0.58s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.58s ease-out",
      transform: "translate3d(0, 0, 0) scale(1)",
      opacity: "0.95",
    });

    document.body.appendChild(flyer);

    const dx = dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
    const dy = dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        flyer.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.25)`;
        flyer.style.opacity = "0";
      });
    });

    setTimeout(() => {
      if (flyer.parentNode) flyer.parentNode.removeChild(flyer);
    }, 620);
  } catch {
    // Non-blocking micro-animation
  }
};
