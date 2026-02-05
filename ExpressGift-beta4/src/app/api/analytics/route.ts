import { NextResponse } from 'next/server';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET() {
  try {
    const visitsResult = await pool.query('SELECT COUNT(*) as total_visits, AVG(duration) as avg_duration FROM analytics_visits');
    const clicksResult = await pool.query('SELECT card_name, COUNT(*) as count FROM analytics_clicks GROUP BY card_name ORDER BY count DESC');
    
    return NextResponse.json({
      totalVisits: parseInt(visitsResult.rows[0].total_visits),
      avgDuration: parseFloat(visitsResult.rows[0].avg_duration || 0),
      clicks: clicksResult.rows
    });
  } catch (error) {
    console.error('Analytics Fetch Error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { type, sessionId, duration, cardName } = await request.json();
    
    if (type === 'visit') {
      await pool.query(
        'INSERT INTO analytics_visits (session_id, duration) VALUES ($1, $2) ON CONFLICT (id) DO UPDATE SET duration = $2',
        [sessionId, duration]
      );
    } else if (type === 'click') {
      await pool.query('INSERT INTO analytics_clicks (card_name) VALUES ($1)', [cardName]);
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Analytics Log Error:', error);
    return NextResponse.json({ error: 'Failed to log analytics' }, { status: 500 });
  }
}
