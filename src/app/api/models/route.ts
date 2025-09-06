import { NextResponse } from 'next/server';
import models from '@/data/models.json';

export async function GET() {
  try {
    return NextResponse.json(models);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch models' },
      { status: 500 }
    );
  }
}
