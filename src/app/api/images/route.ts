import { NextRequest, NextResponse } from 'next/server';
import { unsplash } from '@/lib/unsplash';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const perPage = parseInt(searchParams.get('perPage') || '12');

    const result = await unsplash.photos.list({
      page,
      perPage,
      orderBy: 'popular',
    });

    if (result.errors) {
      console.error('Unsplash API Error:', result.errors);
      return NextResponse.json(
        { error: 'Failed to fetch images from Unsplash', details: result.errors },
        { status: 500 }
      );
    }

    return NextResponse.json({
      images: result.response?.results || [],
      total: result.response?.total || 0,
    });
  } catch (error) {
    console.error('Error in images API route:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
