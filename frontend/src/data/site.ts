export const site = {
  name: 'Chauffeur Service',
  shortName: 'Chauffeur',
  accentName: 'Service',
  tagline: 'Luxury Private Transportation in Tunisia',
  phone: '+216 25 707 991',
  phoneTel: '+21625707991',
  whatsapp: 'https://wa.me/21625707991',
  email: 'info@carthage-transfer.com',
  address: 'Bloc 61, Carthage International Airport, Tunis 1080',
  website: 'https://carthage-transfer.com',
  logo: '/logo.svg',
} as const;

export const services = [
  {
    id: 'airport_transportation' as const,
    title: 'Airport Transportation',
    description:
      'Premium airport transfers from Tunis-Carthage and all major Tunisian airports with flight tracking, meet-and-greet, and one hour free waiting time.',
  },
  {
    id: 'experiential_tours' as const,
    title: 'Experiential Tours',
    description:
      'Curated private tours across Tunisia — from ancient Carthage and Sidi Bou Said to the Sahara — with expert chauffeurs and luxury vehicles.',
  },
  {
    id: 'nationwide_transportation' as const,
    title: 'Nationwide Transportation',
    description:
      'Reliable intercity private transportation throughout Tunisia for business and leisure, with transparent pricing in EUR.',
  },
  {
    id: 'special_events' as const,
    title: 'Special Events',
    description:
      'Elegant chauffeur service for weddings, galas, and VIP arrivals with immaculate vehicles and discreet professional drivers.',
  },
  {
    id: 'corporate_travel' as const,
    title: 'Corporate Travel',
    description:
      'Executive transportation for delegations, conferences, and business travel with dedicated account support and priority dispatch.',
  },
  {
    id: 'chauffeur_service' as const,
    title: 'Chauffeur Service',
    description:
      'Hourly and full-day private chauffeur service for city travel, meetings, and bespoke itineraries across Tunisia.',
  },
  {
    id: 'bus_rental' as const,
    title: 'Bus rental',
    description:
      'Executive coaches and premium buses for delegations, tours, and group travel across Tunisia with professional drivers.',
  },
  {
    id: 'wheelchair_accessible' as const,
    title: 'Wheelchair Accessible Car in Tunisia',
    description:
      'Accessible private transportation with adapted vehicles and trained drivers — available on request for airport and city transfers.',
  },
  {
    id: 'group_bus_transfers' as const,
    title: 'Private & Group Bus Transfers in Tunisia',
    description:
      'Coordinated private and group bus transfers for airports, hotels, events, and nationwide itineraries with fixed transparent pricing.',
  },
] as const;
