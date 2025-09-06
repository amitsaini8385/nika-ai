import { NextResponse } from 'next/server';
import templates from '@/data/templates.json';

export async function GET() {
  try {
    return NextResponse.json(templates);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch templates' },
      { status: 500 }
    );
  }
}
