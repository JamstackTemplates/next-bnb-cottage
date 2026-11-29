import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const headline: string = "A stone cottage, a honeysuckle door and breakfast from our own hens.";
export const introduction = "Four quiet rooms in a 17th-century Cotswold-stone cottage, two minutes’ walk from Arlington Row and the River Coln.";
export const publicEmail = "stay@honeysucklecottage.example";
export const publicPhone: string = "+44 1632 960418";
export const hosts: string = "Ellen & Tom Marlow";

// Street, locality, postal town, region, postcode and country, separated by tabs.
export const postalAddress: string = "Honeysuckle Cottage, The Street\tBibury\tCirencester\tGloucestershire\tGL7 5NJ\tGB";
export const phoneSchedule: string = "Mo-Su 08:00–20:00";

export const showLocalGuide: boolean = true;
export const shareImage = { path: 'og.png', width: 1200, height: 630 };

export interface PostalAddress {
  /** Building or cottage name and street line. */
  streetAddress: string;
  /** Village or town. */
  addressLocality: string;
  /** County or region. */
  addressRegion: string;
  /** Postcode or ZIP code. */
  postalCode: string;
  /** ISO 3166-1 alpha-2 country code. */
  addressCountry: string;
  /** Full single-line formatted address for maps and display. */
  formatted: string;
}

export interface CottageTimes {
  /** Earliest check-in time in 24-hour HH:MM format. */
  checkIn: string;
  /** Latest standard check-in time in 24-hour HH:MM format. */
  checkInEnd: string;
  /** Check-out deadline in 24-hour HH:MM format. */
  checkOut: string;
  /** Weekday breakfast serving window. */
  breakfastWeekday: string;
  /** Weekend (Saturday–Sunday) breakfast serving window. */
  breakfastWeekend: string;
  /** Annual closure note shown as plain text, not computed. */
  closedNote: string;
}

function readAddress(value: string): PostalAddress | null {
  if (!value) return null;
  const [streetAddress = '', addressLocality = '', postalTown = '', addressRegion = '', postalCode = '', addressCountry = ''] = value.split('\t');
  const country = addressCountry
    ? new Intl.DisplayNames(['en'], { type: 'region' }).of(addressCountry)
    : '';
  const regionAndPostcode = [addressRegion, postalCode].filter(Boolean).join(' ');
  return {
    streetAddress, addressLocality, addressRegion, postalCode, addressCountry,
    formatted: [streetAddress, addressLocality, postalTown, regionAndPostcode, country]
      .filter(Boolean).join(', '),
  };
}

const address = readAddress(postalAddress);
const location = [address?.addressLocality, address?.addressRegion].filter(Boolean).join(', ');

export const business = {
  name: config.name,
  description: config.description,
  shortName: config.name.replace(/\s+B&B$/i, ''),
  location,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  phoneHref: publicPhone ? `tel:${publicPhone.replace(/[^\d+]/g, '')}` : '',
  address,
  directionsSummary: "Turn onto The Street beside the River Coln bridge. We are the honey-stone cottage with the green stable door, two minutes’ walk upstream from Arlington Row. Pull straight onto the gravel behind the low drystone wall.",
  times: {
    checkIn: '15:00',
    checkInEnd: '19:30',
    checkOut: '10:30',
    breakfastWeekday: '08:00–09:30',
    breakfastWeekend: '08:30–10:00',
    closedNote: 'Open all year except 23–27 December.',
  } satisfies CottageTimes,
  phoneHours: parseOpeningHours(phoneSchedule),
  enquiries: {
    title: 'Enquire about dates',
    introduction:
      'We’ll reply by email with availability and the price. Your room is only booked once we’ve confirmed in writing.',
    usefulToInclude: [
      'Preferred room (or “any”)',
      'Arrival date and number of nights',
      'Number of guests, plus children’s ages',
      'Whether a dog is coming',
      'Dietary needs or allergies',
      'Estimated arrival time',
    ],
  },
};
