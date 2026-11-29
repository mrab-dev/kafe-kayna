export function buildUpiPaymentUrl({
  upiId = "cafekayna@okaxis",
  payeeName = "CAFE KAYNA",
  amount,
  orderId,
  tableNumber,
}) {
  const params = new URLSearchParams({
    pa: upiId,
    pn: payeeName,
    am: String(amount),
    cu: "INR",
    tn: `CAFE KAYNA Table ${tableNumber} - ${orderId}`,
  });

  return `upi://pay?${params.toString()}`;
}

export function buildUpiQrImageUrl(upiUrl) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    upiUrl
  )}`;
}
