import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET /api/export?type=alkalinity|salinity
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    let query = supabase
      .from('calculations')
      .select('*')
      .order('created_at', { ascending: false });

    if (type && (type === 'alkalinity' || type === 'salinity')) {
      query = query.eq('type', type);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: 'Database error' }, { status: 500 });
    }

    const calculations = data || [];

    // Build CSV
    const headers = ['ID', 'Type', 'Result', 'Unit', 'Inputs', 'Date'];
    const rows = calculations.map((calc) => {
      const inputs = typeof calc.inputs === 'object'
        ? Object.entries(calc.inputs)
            .map(([k, v]) => `${k}=${v}`)
            .join('; ')
        : String(calc.inputs);

      return [
        calc.id,
        calc.type,
        calc.result,
        calc.unit,
        `"${inputs}"`,
        new Date(calc.created_at).toISOString(),
      ].join(',');
    });

    const csv = [headers.join(','), ...rows].join('\n');

    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="aquacalc-export-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  } catch (error) {
    console.error('GET /api/export error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
