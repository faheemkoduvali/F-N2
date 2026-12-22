export interface WeddingEventConfig {
  id: 'nikah' | 'reception';
  eyebrow: string;
  title: string;
  cardInviteLine: string;
  timeDisplay: string;
  dateDisplay: string;
  venue: string;
  venueSubnote?: string;
  startISO: string;
  endISO: string;
  calendarTitle: string;
  calendarDescription: string;
  mapsUrl: string;
  embedMapUrl?: string;
  reminderHoursBefore: number;
  qrLabel: string;
  isTentative?: boolean;
}

export const COUPLE = {
  groom: 'Faheem',
  bride: 'Nihala',
  displayNames: 'Faheem & Nihala',
  monogram: 'F & N',
  monogramCompact: 'F&N',
  locationShort: 'Palakkad, Kerala',
  dateAnchorShort: '07 January 2027',
} as const;

export const SACRED_TEXT = {
  // Strictly rendered in rich espresso brown (#5b4132 / #6b5040)
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahMeaning: 'In the name of Allah, the Most Gracious, the Most Merciful',
  invitationText:
    'In the name of Allah, the Most Gracious, the Most Merciful. With hearts full of joy, we invite you to the Nikah ceremony of',
  receptionInvitationText:
    'In the name of Allah, the Most Gracious, the Most Merciful. With joy in our hearts, we invite you to the wedding reception of',
  duaArabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
  duaTransliteration:
    "Barakallahu lakuma wa baraka alaikuma wa jama'a bainakuma fi khair",
  duaMeaning:
    'May Allah bless you both, shower His blessings upon you, and join you together in goodness.',
  quranVerse:
    'And among His signs is that He created for you spouses from among yourselves that you may find tranquility in them, and He placed between you affection and mercy.',
  quranReference: 'Surah Ar-Rum · 30:21',
} as const;

/**
 * Editable event details.
 * Open items from handoff:
 * - Confirm spelling: "Kallekkad"
 * - Confirm Reception time ("from 12:00 noon") and end time (currently 15:00 placeholder for calendar invite)
 */
export const EVENTS: Record<'nikah' | 'reception', WeddingEventConfig> = {
  nikah: {
    id: 'nikah',
    eyebrow: 'The Ceremony',
    title: 'Nikah',
    cardInviteLine:
      'With hearts full of joy, we invite you to the Nikah ceremony of Faheem & Nihala.',
    timeDisplay: 'Nikah at 11:30 AM – 12:30 PM',
    dateDisplay: 'THURSDAY, 07 JANUARY 2027',
    venue: 'Zawaj Capitol, Kallekkad, Palakkad',
    venueSubnote: 'Palakkad, Kerala',
    startISO: '2027-01-07T11:30:00+05:30',
    endISO: '2027-01-07T12:30:00+05:30',
    calendarTitle: 'Nikah Ceremony — Faheem & Nihala',
    calendarDescription:
      'With hearts full of joy, we invite you to the Nikah ceremony of Faheem & Nihala.\n\nVenue: Zawaj Capitol, Kallekkad, Palakkad\nDirections: https://maps.app.goo.gl/3C26MwP4c6tpqnmJ7',
    mapsUrl: 'https://maps.app.goo.gl/3C26MwP4c6tpqnmJ7',
    embedMapUrl:
      'https://maps.google.com/maps?q=Zawaj+Capitol+Kallekkad+Palakkad+Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed',
    reminderHoursBefore: 3,
    qrLabel: 'Scan for location',
  },
  reception: {
    id: 'reception',
    eyebrow: 'Close Family Gathering',
    title: 'Wedding Reception',
    cardInviteLine:
      'With joy in our hearts, we invite you to the wedding reception of Faheem & Nihala.',
    timeDisplay: 'Reception from 12:00 noon',
    dateDisplay: 'SATURDAY, 09 JANUARY 2027',
    venue: 'At our home',
    startISO: '2027-01-09T12:00:00+05:30',
    // End time (15:00 IST) is a tentative placeholder for calendar invites
    endISO: '2027-01-09T15:00:00+05:30',
    calendarTitle: 'Wedding Reception — Faheem & Nihala',
    calendarDescription:
      'With joy in our hearts, we invite you to the wedding reception of Faheem & Nihala.\n\nVenue: At our home\nDirections: https://maps.app.goo.gl/g4XYZgWnZ9hBj2kT9',
    mapsUrl: 'https://maps.app.goo.gl/g4XYZgWnZ9hBj2kT9',
    reminderHoursBefore: 3,
    qrLabel: 'Scan for location',
    isTentative: true,
  },
};

export const SHARE_META = {
  title: 'Faheem & Nihala — Nikah Invitation',
  text: 'In the name of Allah, we invite you to the Nikah ceremony of Faheem & Nihala on Thursday, 07 January 2027 at Zawaj Capitol, Kallekkad, Palakkad.',
  familyTitle: 'Faheem & Nihala — Wedding Invitation',
  familyText:
    'In the name of Allah, we invite you to celebrate the Nikah & Reception of Faheem & Nihala (07 & 09 January 2027).',
} as const;
