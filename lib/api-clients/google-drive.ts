import { google, type drive_v3 } from "googleapis";

export function createDriveClient(accessToken: string) {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  return google.drive({ version: "v3", auth });
}

export interface DriveFileMetadata {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  createdTime: string;
}

/**
 * List Meet recording files from Google Drive.
 * Google Meet saves recordings as MP4 files in a "Meet Recordings" folder.
 */
export async function listMeetRecordings(
  accessToken: string,
  sinceDate?: string
): Promise<DriveFileMetadata[]> {
  const drive = createDriveClient(accessToken);

  // Google Drive API doesn't support subqueries — use a two-strategy approach:
  // 1. Find the "Meet Recordings" folder and list its MP4 files
  // 2. Fallback: search for MP4 files with "Recording" in the name

  const files: DriveFileMetadata[] = [];

  // Strategy 1: Find "Meet Recordings" folder and list contents
  const folderRes = await drive.files.list({
    q: "name='Meet Recordings' and mimeType='application/vnd.google-apps.folder' and trashed=false",
    fields: "files(id)",
    pageSize: 1,
  });

  const folderId = folderRes.data.files?.[0]?.id;

  if (folderId) {
    let folderQuery = `'${folderId}' in parents and mimeType='video/mp4' and trashed=false`;
    if (sinceDate) {
      folderQuery += ` and createdTime > '${sinceDate}'`;
    }

    let pageToken: string | undefined;
    do {
      const res = await drive.files.list({
        q: folderQuery,
        fields: "nextPageToken, files(id, name, mimeType, size, createdTime)",
        pageSize: 100,
        orderBy: "createdTime desc",
        pageToken,
      });

      for (const file of res.data.files || []) {
        files.push(mapDriveFile(file));
      }
      pageToken = res.data.nextPageToken ?? undefined;
    } while (pageToken);
  }

  // Strategy 2: Also search for files with "GMT" pattern (Meet naming: "Recording - YYYY-MM-DD")
  // This catches files that might not be in the folder
  let fallbackQuery =
    "mimeType='video/mp4' and trashed=false and name contains 'Recording'";
  if (sinceDate) {
    fallbackQuery += ` and createdTime > '${sinceDate}'`;
  }

  const fallbackRes = await drive.files.list({
    q: fallbackQuery,
    fields: "files(id, name, mimeType, size, createdTime)",
    pageSize: 50,
    orderBy: "createdTime desc",
  });

  const existingIds = new Set(files.map((f) => f.id));
  for (const file of fallbackRes.data.files || []) {
    if (!existingIds.has(file.id!)) {
      files.push(mapDriveFile(file));
    }
  }

  return files;
}

/**
 * Download a file from Google Drive as a Buffer.
 */
export async function downloadDriveFile(
  accessToken: string,
  fileId: string
): Promise<Buffer> {
  const drive = createDriveClient(accessToken);

  const res = await drive.files.get(
    { fileId, alt: "media" },
    { responseType: "arraybuffer" }
  );

  return Buffer.from(res.data as ArrayBuffer);
}

/**
 * Get file metadata from Google Drive.
 */
export async function getDriveFileMetadata(
  accessToken: string,
  fileId: string
): Promise<DriveFileMetadata> {
  const drive = createDriveClient(accessToken);

  const res = await drive.files.get({
    fileId,
    fields: "id, name, mimeType, size, createdTime",
  });

  return mapDriveFile(res.data);
}

function mapDriveFile(file: drive_v3.Schema$File): DriveFileMetadata {
  return {
    id: file.id!,
    name: file.name!,
    mimeType: file.mimeType!,
    size: parseInt(file.size || "0", 10),
    createdTime: file.createdTime!,
  };
}
