import { NextResponse } from 'next/server';

export const revalidate = 30;

interface GitHubAsset {
  name?: string;
  download_count?: number;
}

interface GitHubRelease {
  assets?: GitHubAsset[];
}

export async function GET() {
  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'penny-download-web',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      'https://api.github.com/repos/Codift05/penny-native/releases?per_page=20',
      {
        headers,
        next: { revalidate: 30 },
      },
    );

    if (!res.ok) {
      return NextResponse.json(
        {
          total: 0,
          android: 0,
          ios: 0,
          updatedAt: new Date().toISOString(),
          live: false,
        },
        {
          status: 200,
          headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' },
        },
      );
    }

    const releases = (await res.json()) as GitHubRelease[];
    let android = 0;
    let ios = 0;
    let total = 0;

    for (const release of releases) {
      for (const asset of release.assets ?? []) {
        const count = Number(asset.download_count ?? 0);
        const name = (asset.name ?? '').toLowerCase();
        total += count;
        if (name.endsWith('.apk')) android += count;
        else if (name.endsWith('.ipa')) ios += count;
      }
    }

    return NextResponse.json(
      {
        total,
        android,
        ios,
        updatedAt: new Date().toISOString(),
        live: true,
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' },
      },
    );
  } catch {
    return NextResponse.json(
      {
        total: 0,
        android: 0,
        ios: 0,
        updatedAt: new Date().toISOString(),
        live: false,
      },
      { status: 200 },
    );
  }
}
