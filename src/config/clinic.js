// Dados da clínica usados em todo o site.
// Telefone e WhatsApp são do desenvolvedor; os demais dados são ilustrativos.
export const clinic = {
  name: "Al Dente",
  phone: "(16) 99632-2641",
  phoneHref: "tel:+5516996322641",
  whatsapp: "5516996322641", // código do país + DDD + número, só dígitos
  address: "Rua Exemplo, 123 — Araraquara/SP",
  hours: "Segunda a sexta, das 08h às 18h",
  technicalManager: "Nome do responsável — CRO-SP 00000 (dados ilustrativos)",
};

export function whatsappUrl(message) {
  return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;
}
