export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  thumbnailLink?: string;
  webViewLink?: string;
}

export type DriveFileFilter = 'all' | 'images' | 'audio' | 'backups';

export class DriveUnauthorizedError extends Error {
  constructor(message = 'Your Google Drive session expired. Please sign in again.') {
    super(message);
    this.name = 'DriveUnauthorizedError';
  }
}

export class DriveApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DriveApiError';
  }
}

async function handleDriveResponse(res: Response): Promise<Response> {
  if (res.status === 401) {
    throw new DriveUnauthorizedError();
  }
  if (!res.ok) {
    let detail = `Google Drive request failed (${res.status})`;
    try {
      const json = (await res.json()) as { error?: { message?: string } };
      if (json?.error?.message) {
        detail = json.error.message;
      }
    } catch {
      // keep fallback detail
    }
    throw new DriveApiError(detail);
  }
  return res;
}

function escapeDriveQueryValue(input: string): string {
  return input.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export async function listDriveFiles(
  accessToken: string,
  options: { filter?: DriveFileFilter; search?: string } = {}
): Promise<DriveFileItem[]> {
  const clauses: string[] = ['trashed = false'];

  if (options.filter === 'images') {
    clauses.push("mimeType contains 'image/'");
  } else if (options.filter === 'audio') {
    clauses.push(
      "(mimeType contains 'audio/' or name contains '.mp3' or name contains '.wav' or name contains '.m4a' or name contains '.ogg')"
    );
  } else if (options.filter === 'backups') {
    clauses.push(
      "(mimeType = 'application/json' or name contains 'buddy-birthday-scrapbook')"
    );
  } else {
    clauses.push("mimeType != 'application/vnd.google-apps.folder'");
  }

  const trimmed = options.search?.trim();
  if (trimmed) {
    clauses.push(`name contains '${escapeDriveQueryValue(trimmed)}'`);
  }

  const params = new URLSearchParams({
    q: clauses.join(' and '),
    pageSize: '30',
    orderBy: 'modifiedTime desc',
    fields:
      'files(id,name,mimeType,size,modifiedTime,thumbnailLink,webViewLink)',
  });

  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  await handleDriveResponse(res);
  const data = (await res.json()) as { files?: DriveFileItem[] };
  return data.files || [];
}

export async function downloadDriveFileBlob(
  accessToken: string,
  fileId: string
): Promise<Blob> {
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  await handleDriveResponse(res);
  return res.blob();
}

export async function findDriveFileByName(
  accessToken: string,
  fileName: string
): Promise<DriveFileItem | null> {
  const params = new URLSearchParams({
    q: `trashed = false and name = '${escapeDriveQueryValue(fileName)}'`,
    pageSize: '1',
    fields: 'files(id,name,mimeType,size,modifiedTime)',
  });
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  await handleDriveResponse(res);
  const data = (await res.json()) as { files?: DriveFileItem[] };
  return data.files?.[0] || null;
}

export async function uploadDriveJsonBackup(
  accessToken: string,
  options: {
    fileName: string;
    jsonContent: string;
    existingFileId?: string;
  }
): Promise<DriveFileItem> {
  if (options.existingFileId) {
    const res = await fetch(
      `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(
        options.existingFileId
      )}?uploadType=media&fields=id,name,mimeType,size,modifiedTime`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: options.jsonContent,
      }
    );
    await handleDriveResponse(res);
    return (await res.json()) as DriveFileItem;
  }

  const boundary = `buddy_drive_${Date.now()}`;
  const metadata = JSON.stringify({
    name: options.fileName,
    mimeType: 'application/json',
  });

  const body =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${metadata}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: application/json\r\n\r\n` +
    `${options.jsonContent}\r\n` +
    `--${boundary}--`;

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,modifiedTime',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body,
    }
  );
  await handleDriveResponse(res);
  return (await res.json()) as DriveFileItem;
}

export async function deleteDriveFile(
  accessToken: string,
  fileId: string
): Promise<void> {
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  await handleDriveResponse(res);
}
