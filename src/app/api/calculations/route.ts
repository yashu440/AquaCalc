import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET /api/calculations?type=alkalinity|salinity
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
      console.error('Supabase fetch error:', error);
      return NextResponse.json(
        { calculations: [], error: 'Database error' },
        { status: 500 }
      );
    }

    return NextResponse.json({ calculations: data || [] });
  } catch (error) {
    console.error('GET /api/calculations error:', error);
    return NextResponse.json(
      { calculations: [], error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/calculations
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, inputs, result, unit } = body;

    if (!type || !inputs || result === undefined || !unit) {
      return NextResponse.json(
        { error: 'Missing required fields: type, inputs, result, unit' },
        { status: 400 }
      );
    }

    if (type !== 'alkalinity' && type !== 'salinity') {
      return NextResponse.json(
        { error: 'Type must be "alkalinity" or "salinity"' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('calculations')
      .insert([{ type, inputs, result, unit }])
      .select()
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json(
        { error: 'Failed to save calculation' },
        { status: 500 }
      );
    }

    return NextResponse.json({ calculation: data }, { status: 201 });
  } catch (error) {
    console.error('POST /api/calculations error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
