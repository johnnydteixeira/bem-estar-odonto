export const units = [
  { name: "Campo Grande", address: "Estrada Santa Maria, 1844 - Campo Grande, Rio de Janeiro - RJ", phone: "(21) 99159-7096", whatsapp: "5521991597096" },
  { name: "Bangu", address: "Rua Roque Barbosa, 661 - Bangu, Rio de Janeiro - RJ", phone: "(21) 2146-5709", whatsapp: "5521973786882" },
] as const;

export const whatsappMessage = "Olá! Vim pelo site e gostaria de agendar uma avaliação.";

export function whatsappUrl(number: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage)}`;
}

/** Link de todos os botões principais: a equipe de Campo Grande recebe o agendamento. */
export const mainWhatsAppUrl = whatsappUrl(units[0].whatsapp);

export function mapsUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
