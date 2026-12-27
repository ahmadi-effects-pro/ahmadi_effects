// Your contact details. Change them here and the whole site follows.
export const site = {
  brand: 'Ahmadi Effects',
  whatsapp: '212773778859',
  phoneLabel: '+212 773 778 859',
  instagram: 'https://instagram.com/ahmadi.effects',
  instagramHandle: '@ahmadi.effects',
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
