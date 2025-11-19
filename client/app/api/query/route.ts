import { NextRequest, NextResponse } from 'next/server';
import type { RAGQuery } from '@/lib/types';
import { processQuery } from '@/lib/rag/query-handler';
import { getDatabase } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    // Initialize database (ensures it's ready)
    getDatabase();

    const body: RAGQuery = await request.json();

    if (!body.query || typeof body.query !== 'string') {
      return NextResponse.json(
        { error: 'Invalid query' },
        { status: 400 }
      );
    }

    // Add realistic delay for mock implementation
    await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 500));

    // Process query
    const response = await processQuery(body);

    return NextResponse.json(response);
  } catch (error) {
    console.error('Query processing error:', error);
    return NextResponse.json(
      { error: 'Failed to process query' },
      { status: 500 }
    );
  }
}
