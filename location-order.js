document.addEventListener("click", (event) => {
  const link = event.target.closest("a.book-order, a.featured-order-button");
  if (!link || !link.href.includes("wa.me/")) return;

  event.preventDefault();
  const originalUrl = link.href;
  let navigated = false;
  const goToWhatsApp = (url) => {
    if (navigated) return;
    navigated = true;
    window.location.assign(url);
  };

  if (!navigator.geolocation) {
    goToWhatsApp(originalUrl);
    return;
  }

  const fallbackTimer = window.setTimeout(() => goToWhatsApp(originalUrl), 6000);
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      window.clearTimeout(fallbackTimer);
      const orderUrl = new URL(originalUrl);
      const message = orderUrl.searchParams.get("text") || "سلام، می‌خواهم این کتاب را سفارش بدهم.";
      const mapLink = `https://www.google.com/maps?q=${coords.latitude},${coords.longitude}`;
      orderUrl.searchParams.set("text", `${message.trim()}\nموقعیت مکانی: ${mapLink}`);
      goToWhatsApp(orderUrl.toString());
    },
    () => {
      window.clearTimeout(fallbackTimer);
      goToWhatsApp(originalUrl);
    },
    { enableHighAccuracy: true, timeout: 5000, maximumAge: 60000 }
  );
});
