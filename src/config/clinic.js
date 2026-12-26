// Dados da clínica usados em todo o site.
// ATENÇÃO: valores de exemplo. Substitua antes de publicar.
export const clinic = {
  name: "Al Dente",
  phone: "(16) 99999-9999",
  phoneHref: "tel:+5516999999999",
  whatsapp: "5516999999999", // código do país + DDD + número, só dígitos
  address: "Rua Exemplo, 123 — Araraquara/SP",
  hours: "Segunda a sexta, das 08h às 18h",
  technicalManager: "Nome do responsável — CRO-SP 00000",
};

export function whatsappUrl(message) {
  return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;
}
