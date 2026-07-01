export function buildWhatsAppLink(number: string, template: string, productName?: string) {
  const message = productName
    ? template.replace("{product_name}", productName)
    : template;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}
