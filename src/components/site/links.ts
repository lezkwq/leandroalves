export function getWhatsAppUrl({
  name,
  location,
  service,
}: {
  name: string;
  location: string;
  service: string;
}) {
  const message = `Olá, Leandro! Vi o site da L.A Reparos e gostaria de uma estimativa. Meu nome é ${name} e estou em ${location}. Preciso de ajuda com ${service}.`;
  return `https://wa.me/5547997618560?text=${encodeURIComponent(message)}`;
}

export const INSTAGRAM_URL = "https://instagram.com/leandroalves.rhoficial";
export const PHONE_URL = "tel:+5547997618560";
