// Shop contact details: the single place to change them.
export const WHATSAPP_NUMBER = "551532732891";
export const PHONE_DISPLAY = "(15) 3273-2891";
export const ADDRESS = "Rua Doutor Virgilio de Rezende, 1450. Itapetininga - SP";
export const HOURS = "Seg a Sex 8:30h–18h · Sáb 8:30h–13h";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
