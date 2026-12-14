import { NextResponse } from 'next/server';

export const revalidate = 30;

export async function GET() {
  return NextResponse.json({
    total: 0,
    android: 0,
    ios: 0,
    updatedAt: new Date().toISOString(),
    live: false,
  });
}
