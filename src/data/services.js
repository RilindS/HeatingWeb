import { IMAGES } from './images';
import { ROUTES } from './site';

export const SERVICES = [
  {
    id: 'heizung',
    number: '01',
    title: 'Heizung',
    icon: 'flame',
    to: ROUTES.heating,
    teaser: 'Professionelle Heizsystemlösungen für Neubauten und Wartung.',
    lead: 'Professionelle Heizsystemlösungen für Neubauten und Sanierung.',
    description:
      'Unser Heizungswartungsservice sorgt für optimale Leistung und Langlebigkeit Ihres Heizungssystems. Wir führen gründliche Inspektionen und Wartungsarbeiten durch, um Ausfälle zu verhindern, die Effizienz zu steigern und Energiekosten zu senken.',
    cover: IMAGES['fussbodenheizung-wohnraum'],
    gallery: [
      IMAGES.technikraum,
      IMAGES['fussbodenheizung-wohnraum'],
      IMAGES['fussbodenheizung-zimmer'],
      IMAGES['luft-waermepumpe'],
      IMAGES['gas-brennwert'],
      IMAGES['waermepumpe-aussen'],
      IMAGES.pelletkessel,
      IMAGES.kombispeicher,
    ],
  },
  {
    id: 'sanitaer',
    number: '02',
    title: 'Sanitär',
    icon: 'droplet',
    to: ROUTES.sanitary,
    teaser: 'Effiziente Sanitärlösungen für komfortables Wohnen.',
    lead: 'Wir sind Ihr zuverlässiger Partner, wenn es um die Planung und Montage von Badezimmern geht.',
    description:
      'Unser Wassersystemservice bietet gründliche Wartung, um sicherzustellen, dass Ihre Sanitär- und Wassersysteme reibungslos und effizient funktionieren. Wir führen detaillierte Inspektionen durch, ergreifen vorbeugende Maßnahmen, um Probleme zu vermeiden, und minimieren Reparaturkosten.',
    cover: IMAGES['bad-waschtisch'],
    gallery: [
      IMAGES['bad-waschtisch'],
      IMAGES['gaeste-wc'],
      IMAGES.rohrmontage,
      IMAGES.vorwandinstallation,
      IMAGES.wasserinstallation,
    ],
  },
  {
    id: 'wartung',
    number: '03',
    title: 'Wartung',
    icon: 'wrench',
    to: ROUTES.maintenance,
    teaser: 'Zuverlässige Wartung für eine lange Lebensdauer Ihrer Systeme.',
    lead: 'Firma Simnica ist Ihr Experte für die Wartung und Reparatur von Heizungs- und Sanitäranlagen.',
    description:
      'Unser Wartungsservice stellt sicher, dass alle Systeme regelmäßig überprüft und gewartet werden, um die Zuverlässigkeit und Langlebigkeit zu gewährleisten. Durch präventive Wartungsmaßnahmen können potenzielle Probleme frühzeitig erkannt und größere Reparaturen vermieden werden.',
    cover: IMAGES.wasserinstallation,
    gallery: [
      IMAGES.wasserinstallation,
      IMAGES['waermepumpe-innen'],
      IMAGES.wandheizgeraet,
      IMAGES.technikraum,
    ],
  },
];

export const PROCESS = [
  { title: 'Beratung', text: 'Kostenlose Erstberatung – individuell und unverbindlich.' },
  { title: 'Planung', text: 'Maßgeschneiderte Lösungen, genau auf Ihre Bedürfnisse abgestimmt.' },
  { title: 'Montage', text: 'Sorgfältige Ausführung bei Neubau und Renovierung.' },
  { title: 'Wartung', text: 'Regelmäßige Überprüfung für eine lange Lebensdauer Ihrer Anlage.' },
];

export const PROJECT_HIGHLIGHTS = [
  IMAGES.technikraum,
  IMAGES['bad-waschtisch'],
  IMAGES['fussbodenheizung-zimmer'],
  IMAGES.vorwandinstallation,
  IMAGES['gaeste-wc'],
  IMAGES.rohrmontage,
];
