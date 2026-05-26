/** Fleet — local car images from /public/cars (Fleet & Booking preview only). */

const car = (filename: string) => `/cars/${encodeURI(filename)}`;

export type FleetCategory = 'Economy' | 'Standard' | 'VIP' | 'SUV' | 'Van' | 'Bus';

export const fleetCategoryOrder: FleetCategory[] = [
  'Economy',
  'Standard',
  'VIP',
  'SUV',
  'Van',
  'Bus',
];

export interface FleetVehicle {
  nameKey: string;
  category: FleetCategory;
  image: string;
}

export const fleetVehicles: FleetVehicle[] = [
  { nameKey: 'economySedan', category: 'Economy', image: car('Standard-sedan-carthage-transfer-300x176.webp') },
  {
    nameKey: 'economyVan',
    category: 'Economy',
    image: car(
      'ford-transit-courier-ford-transit-connect-2016-ford-transit-250-2018-ford-transit-350-xl-2016-ford-transit-150-lincoln-motor-company-095eba84db739507ea8eb8e5e70ee417-300x199.png'
    ),
  },
  { nameKey: 'standardSedan', category: 'Standard', image: car('premium-sedan-2024-carthage-transfer.webp') },
  { nameKey: 'standardVan', category: 'Standard', image: car('toyota-hiris.webp') },
  { nameKey: 'vipSedan', category: 'VIP', image: car('mercedes-s-class.webp') },
  { nameKey: 'vipSedan', category: 'VIP', image: car('mercedes-e-class-2024-carthage-transfer.webp') },
  { nameKey: 'vipVan', category: 'VIP', image: car('Mercedes-V-Class-Vip-Transfers-Tunisia.webp') },
  { nameKey: 'luxurySuv', category: 'SUV', image: car('landcruiser-prado.webp') },
  { nameKey: 'executiveVan', category: 'Van', image: car('Premium-8-Seaters-Van-Transfers-Tunisia.webp') },
  { nameKey: 'executiveVan', category: 'Van', image: car('Toyota-Hiace-Transfers-Tunisia.webp') },
  { nameKey: 'accessibleVan', category: 'Van', image: car('Renault-Express-Minivan-Transfers-Tunisia.webp') },
  { nameKey: 'executiveBus', category: 'Bus', image: car('Toyota-Coaster-Transfers-Tunisia.webp') },
  { nameKey: 'premiumBus', category: 'Bus', image: car('Toyota-Novo-Otokar-Transfers-Tunisia.webp') },
  { nameKey: 'luxuryCoach', category: 'Bus', image: car('Big-bus-52-Transfers-Tunisia.webp') },
];

export function getFleetByCategory(): Record<FleetCategory, FleetVehicle[]> {
  const grouped = Object.fromEntries(
    fleetCategoryOrder.map((cat) => [cat, [] as FleetVehicle[]])
  ) as Record<FleetCategory, FleetVehicle[]>;
  for (const vehicle of fleetVehicles) {
    grouped[vehicle.category].push(vehicle);
  }
  return grouped;
}

export const bookingFleetPreview: FleetVehicle[] = [
  { nameKey: 'vipSedan', category: 'VIP', image: car('mercedes-s-class.webp') },
  { nameKey: 'standardSedan', category: 'Standard', image: car('premium-sedan-2024-carthage-transfer.webp') },
  { nameKey: 'vipVan', category: 'VIP', image: car('Mercedes-V-Class-Vip-Transfers-Tunisia.webp') },
];

/** Hero & fleet showcase — premium vehicles with capacity hints */
export const featuredFleet = [
  { nameKey: 'vipSedan', category: 'VIP' as const, image: car('mercedes-s-class.webp'), passengers: 3, luggage: 3 },
  { nameKey: 'standardSedan', category: 'Standard' as const, image: car('mercedes-e-class-2024-carthage-transfer.webp'), passengers: 3, luggage: 2 },
  { nameKey: 'vipVan', category: 'VIP' as const, image: car('Mercedes-V-Class-Vip-Transfers-Tunisia.webp'), passengers: 7, luggage: 7 },
  { nameKey: 'executiveVan', category: 'Van' as const, image: car('Premium-8-Seaters-Van-Transfers-Tunisia.webp'), passengers: 8, luggage: 8 },
] as const;

export const heroVehicleImage = car('mercedes-s-class.webp');
