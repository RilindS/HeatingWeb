export const SITE = {
  name: 'Firma Simnica',
  tagline: 'Heizung · Sanitär · Klimatechnik',
  url: 'https://simnica-shk.de',
  phone: '+49 157 54652558',
  phoneHref: 'tel:+4915754652558',
  email: 'info@simnica-rt.de',
  whatsapp: 'https://wa.me/4915754652558',
  instagram: 'https://www.instagram.com/simnica.shk/',
  address: { street: 'Zeppelinstrasse 27', zip: '72793', city: 'Pfullingen' },
  mapUrl: 'https://www.google.com/maps/place/Zeppelinstrasse+27,+72793+Pfullingen,+Germany',
};

// Legacy URL paths are kept unchanged so existing links and search results keep working.
export const ROUTES = {
  home: '/',
  about: '/notdienst',
  services: '/bäder',
  heating: '/heizung',
  sanitary: '/sanitär',
  maintenance: '/reutlingen',
  contact: '/pfullingen',
  imprint: '/impressum',
  privacy: '/nutzungsbedingungen',
};

export const NAV_ITEMS = [
  { label: 'Home', to: ROUTES.home, match: [ROUTES.home] },
  { label: 'Über uns', to: ROUTES.about, match: [ROUTES.about] },
  {
    label: 'Dienstleistungen',
    to: ROUTES.services,
    match: [ROUTES.services, ROUTES.heating, ROUTES.sanitary, ROUTES.maintenance],
  },
  { label: 'Kontakt', to: ROUTES.contact, match: [ROUTES.contact] },
];
