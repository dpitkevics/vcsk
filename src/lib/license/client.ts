const SUPABASE_FUNCTIONS_URL = process.env.SUPABASE_FUNCTIONS_URL;
const LICENSE_ADMIN_SECRET = process.env.LICENSE_ADMIN_SECRET;

interface CreateLicenseResponse {
  success: boolean;
  licenseKey?: string;
  downloadToken?: string;
  expiresAt?: string;
  error?: string;
}

interface DownloadLinks {
  mac: string;
  win: string;
  linux: string;
}

interface GetDownloadLinksResponse {
  success: boolean;
  links?: DownloadLinks;
  expiresAt?: string;
  error?: string;
}

export async function createLicense(): Promise<CreateLicenseResponse> {
  if (!SUPABASE_FUNCTIONS_URL || !LICENSE_ADMIN_SECRET) {
    console.error('License service not configured - missing SUPABASE_FUNCTIONS_URL or LICENSE_ADMIN_SECRET');
    return { success: false, error: 'License service not configured' };
  }

  try {
    const response = await fetch(`${SUPABASE_FUNCTIONS_URL}/create-license`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        secret: LICENSE_ADMIN_SECRET,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Create license error:', data);
      return { success: false, error: data.error || 'Failed to create license' };
    }

    return {
      success: true,
      licenseKey: data.licenseKey,
      downloadToken: data.downloadToken,
      expiresAt: data.expiresAt,
    };
  } catch (error) {
    console.error('Create license exception:', error);
    return { success: false, error: 'Failed to connect to license service' };
  }
}

export async function getDownloadLinks(downloadToken: string): Promise<GetDownloadLinksResponse> {
  if (!SUPABASE_FUNCTIONS_URL) {
    console.error('Download service not configured - missing SUPABASE_FUNCTIONS_URL');
    return { success: false, error: 'Download service not configured' };
  }

  const platforms = ['mac', 'win', 'linux'] as const;
  const links: Partial<DownloadLinks> = {};
  let expiresAt: string | undefined;

  try {
    for (const platform of platforms) {
      const response = await fetch(`${SUPABASE_FUNCTIONS_URL}/get-download-link`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: downloadToken,
          platform: platform,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error(`Get download link error for ${platform}:`, data);
        continue;
      }

      links[platform] = data.downloadUrl;
      if (!expiresAt && data.expiresAt) {
        expiresAt = data.expiresAt;
      }
    }

    if (!links.mac && !links.win && !links.linux) {
      return { success: false, error: 'Failed to get any download links' };
    }

    return {
      success: true,
      links: links as DownloadLinks,
      expiresAt,
    };
  } catch (error) {
    console.error('Get download links exception:', error);
    return { success: false, error: 'Failed to connect to download service' };
  }
}
