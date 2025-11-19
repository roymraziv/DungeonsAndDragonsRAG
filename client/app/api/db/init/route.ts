import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { seedDatabase } from '@/lib/db/seed';

export async function GET() {
  try {
    // Initialize database (creates tables if they don't exist)
    getDatabase();

    // Seed database with sample data
    seedDatabase();

    return NextResponse.json({
      success: true,
      message: 'Database initialized and seeded successfully'
    });
  } catch (error) {
    console.error('Database initialization error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to initialize database' },
      { status: 500 }
    );
  }
}
