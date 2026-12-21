import { WeddingEventConfig } from '../config/wedding';

function toUTCStamp(isoString: string): string {
  const date = new Date(isoString);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
  );
}

function escapeICS(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildICSContent(event: WeddingEventConfig): string {
  const dtStamp = toUTCStamp(new Date().toISOString());
  const dtStart = toUTCStamp(event.startISO);
  const dtEnd = toUTCStamp(event.endISO);
  const uid = `faheem-nihala-${event.id}-2027@wedding.invite`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Faheem & Nihala//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeICS(event.calendarTitle)}`,
    `DESCRIPTION:${escapeICS(event.calendarDescription)}`,
    `LOCATION:${escapeICS(event.venue)}`,
    `URL:${event.mapsUrl}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    `TRIGGER:-PT${event.reminderHoursBefore}H`,
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeICS(`Reminder: ${event.calendarTitle}`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}

export function downloadICS(event: WeddingEventConfig): void {
  const content = buildICSContent(event);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `faheem-nihala-${event.id}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildGoogleCalendarUrl(event: WeddingEventConfig): string {
  const dates = `${toUTCStamp(event.startISO)}/${toUTCStamp(event.endISO)}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.calendarTitle,
    dates,
    details: event.calendarDescription,
    location: event.venue,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
