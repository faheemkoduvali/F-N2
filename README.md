# Faheem & Nihala — Wedding Invitation Website

An ivory, espresso-brown, and antique-gold digital wedding invitation crafted for **Faheem & Nihala** (07 January 2027, Palakkad, Kerala) and ready to deploy directly to **Vercel**.

## Highlights
- **Interactive Wax-Seal Envelope** (`F & N`) resting on a warm woven-linen & white-orchid flat-lay; tap or press Enter/Space to break the seal, open the flap in 3D, and slide out the invitation.
- **Gold Islamic Arch Hero** with precision path-drawn double hairlines, blended jasmine & orchid botanical corners, rich **brown Arabic Bismillah**, exact invitation wording, sweeping script names, and subtle scroll parallax.
- **Live Countdown** to `07 January 2027, 11:30 AM IST` with tabular lining numerals (plus graceful day-of and post-event states).
- **Heirloom Event Card(s)** featuring exact wording, locally generated **vector brown QR codes** (`#4a3326`, transparent background, click to enlarge), **Get directions**, and **Add to calendar** (both **Google Calendar** and downloadable **`.ics` with a 3-hour reminder**).
- **Venue Map** with a softly warm-toned Google Maps embed for Zawaj Capitol, copy-location action, and a tab for the home reception on `/family`.
- **Blessed Dua Section** in espresso brown Arabic with transliteration and English meaning.
- **Printable Digital Keepsake Card** (`Print / Save PDF`), native **Share** button (Web Share API with clipboard fallback), drifting jasmine petals canvas (honors `prefers-reduced-motion` and includes a pause toggle), and a `1200×630` Open Graph preview (`public/og.png`) for WhatsApp.

## Privacy: Nikah vs. Family Route
- **Default URL (`/`)**: shows **only the Nikah** ceremony (no visible link or hint to the Reception).
- **Family URL (`/family` or `/?family`)**: shows **both the Nikah and the Home Reception** card. Note that client-side routing only hides the Reception card visually from the default page; its details still exist in the compiled JavaScript bundle.

## Customizing Event Details
All wording, times, map URLs, and sacred text live in one file:

- `src/config/wedding.ts` — edit dates, times, venue spelling, map links, and `.ics` reminder lead time.
- `src/styles/tokens.css` — edit colors (`:root` variables), fonts, and shadows.

## Open Items to Confirm Before Sharing
1. Confirm the spelling of **`Kallekkad`** in `src/config/wedding.ts` and `index.html`.
2. Confirm the Reception time (currently `"Reception from 12:00 noon"`) and its end time for the calendar invite (currently a `15:00` IST placeholder in `EVENTS.reception.endISO`).
3. Have someone fluent in Arabic review the rendered Bismillah and dua text.
4. Once deployed on Vercel, open the live URL on a phone to confirm the Google Maps embed loads cleanly, scan both QR codes, and preview the link in WhatsApp (replace `og:image` with the full `https://<your-domain>/og.png` URL if WhatsApp requires an absolute URL on your domain).

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment
```bash
npm run build
```

Deploy by connecting this repository in Vercel (framework preset: **Vite**, build command: `npm run build`, output directory: `dist`). `vercel.json` is already configured with `cleanUrls` and the `/family` rewrite.
