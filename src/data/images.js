// Generated from the optimized files in /public/img (WebP, responsive widths).
// Each entry: intrinsic size of the largest file, available widths, and a German alt text.
const RAW = {
  'technikraum': { widths: [480, 960, 1600], width: 1600, height: 2133, alt: "Fertig installierte Heizungsanlage mit Wärmespeicher und gedämmten Rohrleitungen im Technikraum" },
  'fussbodenheizung-wohnraum': { widths: [480, 960, 1600], width: 1600, height: 2133, alt: "Verlegte Fußbodenheizung in einem Wohnraum vor dem Estrich" },
  'fussbodenheizung-zimmer': { widths: [480, 960, 1600], width: 1600, height: 2133, alt: "Heizschlangen der Fußbodenheizung in einem Zimmer mit Fenster" },
  'bad-waschtisch': { widths: [480, 960, 1600], width: 1600, height: 2133, alt: "Fertiges Badezimmer mit Waschtisch, Spiegelschrank und bodengleicher Dusche" },
  'gaeste-wc': { widths: [480, 960, 1600], width: 1600, height: 2133, alt: "Fertig montiertes Gäste-WC mit Wand-WC und kompaktem Handwaschbecken" },
  'rohrmontage': { widths: [480, 828], width: 828, height: 1104, alt: "Installateur bei der Montage von Abwasserleitungen im Rohbau" },
  'vorwandinstallation': { widths: [480, 828], width: 828, height: 1104, alt: "Vorwandelement für ein Wand-WC im Rohbau, mit Laser ausgerichtet" },
  'wasserinstallation': { widths: [480, 828], width: 828, height: 1104, alt: "Sauber verlegte Trinkwasser- und Heizungsleitungen im Hausanschlussraum" },
  'team': { widths: [480, 960, 1067], width: 1067, height: 802, alt: "Qendrim Simnica und sein Kollege vor dem Firmenfahrzeug" },
  'luft-waermepumpe': { widths: [480, 576], width: 576, height: 576, alt: "Luft-Wasser-Wärmepumpe mit Speicher als Systemdarstellung" },
  'gas-brennwert': { widths: [480, 576], width: 576, height: 474, alt: "Wandgerät mit Speicher und Verrohrung als Systemdarstellung" },
  'waermepumpe-aussen': { widths: [480, 578], width: 578, height: 553, alt: "Außeneinheit einer Wärmepumpe an einer Hauswand" },
  'pelletkessel': { widths: [480, 700], width: 700, height: 436, alt: "Heizkessel in modernem Design" },
  'kombispeicher': { widths: [480, 696], width: 696, height: 437, alt: "Heizkessel mit Kombispeicher" },
  'waermepumpe-innen': { widths: [480, 800], width: 800, height: 800, alt: "Moderne Heizungsanlage mit Verkleidung" },
  'wandheizgeraet': { widths: [480, 680], width: 680, height: 680, alt: "Wandheizgerät mit Touch-Display" },
  'logo': { widths: [480, 960, 1208], width: 1208, height: 726, alt: "Simnica Meisterbetrieb Heizung Sanitär Klimatechnik" },
};

/**
 * Build the props needed to render a responsive <img> for a project photo.
 * `src` is a mid-size fallback, `full` the largest file (used by the lightbox).
 */
const build = (slug) => {
  const { widths, width, height, alt } = RAW[slug];
  const file = (w) => `/img/${slug}-${w}.webp`;
  const mid = widths.find((w) => w >= 800) ?? widths[widths.length - 1];
  return {
    slug,
    alt,
    width,
    height,
    src: file(mid),
    full: file(widths[widths.length - 1]),
    srcSet: widths.map((w) => `${file(w)} ${w}w`).join(', '),
  };
};

export const IMAGES = Object.fromEntries(Object.keys(RAW).map((slug) => [slug, build(slug)]));
