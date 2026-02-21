import { google } from "googleapis";

export function createCalendarClient(accessToken: string) {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  return google.calendar({ version: "v3", auth });
}

export async function listGoogleCalendarEvents(
  accessToken: string,
  timeMin: string,
  timeMax: string
) {
  const calendar = createCalendarClient(accessToken);
  const response = await calendar.events.list({
    calendarId: "primary",
    timeMin,
    timeMax,
    singleEvents: true,
    orderBy: "startTime",
    maxResults: 100,
  });
  return response.data.items || [];
}

export async function createGoogleCalendarEvent(
  accessToken: string,
  event: {
    summary: string;
    description?: string;
    start: { dateTime: string; timeZone?: string };
    end: { dateTime: string; timeZone?: string };
  }
) {
  const calendar = createCalendarClient(accessToken);
  const response = await calendar.events.insert({
    calendarId: "primary",
    requestBody: {
      summary: event.summary,
      description: event.description,
      start: event.start,
      end: event.end,
    },
  });
  return response.data;
}

export async function deleteGoogleCalendarEvent(
  accessToken: string,
  eventId: string
) {
  const calendar = createCalendarClient(accessToken);
  await calendar.events.delete({
    calendarId: "primary",
    eventId,
  });
}
