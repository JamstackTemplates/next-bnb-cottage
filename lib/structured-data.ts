import { business, shareImage } from '../content/business.ts';
import { amenities, anyDogsAllowed, roomPriceRange, rooms } from '../content/rooms.ts';
import { absoluteUrl } from './paths.ts';

/** BedAndBreakfast structured data derived from typed cottage content. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const image = url ? `${url}${shareImage.path}` : undefined;

  const { address, phone } = business;

  return {
    '@context': 'https://schema.org',
    '@type': 'BedAndBreakfast',
    name: business.name,
    description: business.description,
    email: business.email,
    ...(phone ? { telephone: phone } : {}),
    ...(url ? { url } : {}),
    ...(image ? { image } : {}),
    ...(address ? {
      address: {
        '@type': 'PostalAddress',
        ...(address.streetAddress ? { streetAddress: address.streetAddress } : {}),
        ...(address.addressLocality ? { addressLocality: address.addressLocality } : {}),
        ...(address.addressRegion ? { addressRegion: address.addressRegion } : {}),
        ...(address.postalCode ? { postalCode: address.postalCode } : {}),
        ...(address.addressCountry ? { addressCountry: address.addressCountry } : {}),
      },
    } : {}),
    checkinTime: business.times.checkIn,
    checkoutTime: business.times.checkOut,
    petsAllowed: anyDogsAllowed(rooms),
    priceRange: roomPriceRange(rooms),
    amenityFeature: amenities.map((item) => ({
      '@type': 'LocationFeatureSpecification',
      name: item.label,
      value: true,
    })),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
