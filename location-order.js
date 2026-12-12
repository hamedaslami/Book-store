document.addEventListener("click", (event) => {
  const link = event.target.closest("a.book-order, a.featured-order-button");
  if (!link || !link.href.includes("wa.me/")) return;

  event.preventDefault();
  const originalUrl = link.href;
  const whatsappWindow = window.open("about:blank", "_blank");
  const openWhatsApp = (url) => {
    if (whatsappWindow) whatsappWindow.location.href = url;
    else window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!navigator.geolocation) {
    openWhatsApp(originalUrl);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      const orderUrl = new URL(originalUrl);
      const message = orderUrl.searchParams.get("text") || "سلام، می‌خواهم این کتاب را سفارش بدهم.";
      const cleanMessage = message.replace(/\n?لطفاً موقعیت مکانی‌تان را هم در واتساپ ارسال کنید\.?/g, "").trim();
      const mapLink = `https://www.google.com/maps?q=${coords.latitude},${coords.longitude}`;
      orderUrl.searchParams.set("text", `${cleanMessage}\nموقعیت مکانی: ${mapLink}`);
      openWhatsApp(orderUrl.toString());
    },
    () => openWhatsApp(originalUrl),
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
});
