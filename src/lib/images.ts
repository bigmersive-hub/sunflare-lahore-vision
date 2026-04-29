// Unsplash placeholder images. Easy to swap for real Big Tech Solar photos later —
// just replace the URL strings with imports from src/assets.

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  // Heroes
  heroRooftop: u("photo-1509391366360-2e959784a276"),
  heroCity: u("photo-1532601224476-15c79f2f7a51"),
  heroBattery: u("photo-1466611653911-95081537e5b7"),
  heroFamily: u("photo-1583243567239-3727a3373d2c"),
  heroSun: u("photo-1466611653911-95081537e5b7"),
  heroInstall: u("photo-1559302504-64aae6ca6b6d"),
  heroPanelsClose: u("photo-1559302504-64aae6ca6b6d"),
  heroBatteryRoom: u("photo-1591488320449-011701bb6704"),
  heroTeam: u("photo-1581094794329-c8112a89af12"),
  heroJourney: u("photo-1497436072909-60f360e1d4b1"),
  heroPremium: u("photo-1605980776566-0486c3ac7617"),
  heroOffice: u("photo-1497366216548-37526070297c"),
  heroConsultant: u("photo-1573497019940-1c28c88b4f3e"),

  // Sections
  homeSolar: u("photo-1509389968955-0b7f5fcc7d3a", 1200),
  panelsRoof: u("photo-1545209463-e2825498edbf", 1200),
  panelsClose: u("photo-1559302504-64aae6ca6b6d", 1200),
  inverter: u("photo-1591488320449-011701bb6704", 1200),
  battery: u("photo-1497436072909-60f360e1d4b1", 1200),
  install: u("photo-1581094794329-c8112a89af12", 1200),
  city: u("photo-1532601224476-15c79f2f7a51", 1200),
  cityNight: u("photo-1518770660439-4636190af475", 1200),
  monitoring: u("photo-1551288049-bebda4e38f71", 1200),
  warranty: u("photo-1450101499163-c8848c66ca85", 1200),
  homeLit: u("photo-1494526585095-c41746248156", 1200),
  founder: u("photo-1560250097-0b93528c311a", 800),
  team: u("photo-1521737711867-e3b97375f902", 1200),
  panelsBlue: u("photo-1466611653911-95081537e5b7", 1200),
  techInspect: u("photo-1581094794329-c8112a89af12", 1200),
  cardResidential: u("photo-1559302504-64aae6ca6b6d", 900),
  cardBattery: u("photo-1497436072909-60f360e1d4b1", 900),
  cardCommercial: u("photo-1518709268805-4e9042af2176", 900),
};

export const TESTIMONIAL_AVATARS = [
  u("photo-1535713875002-d1d0cf377fde", 200),
  u("photo-1494790108377-be9c29b29330", 200),
  u("photo-1500648767791-00dcc994a43e", 200),
];