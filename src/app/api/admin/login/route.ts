import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    const expectedUsername = process.env.ADMIN_LOGIN_USERNAME || 'akash@69';
    const expectedPassword = process.env.ADMIN_INITIAL_PASSWORD || 'techmate_secure_admin_2026';

    if (username === expectedUsername && password === expectedPassword) {
      const response = NextResponse.json({ success: true, username: expectedUsername });
      response.cookies.set('techmate_admin_session', 'authenticated_admin_session_token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24, // 24 hours
        path: '/',
      });
      return response;
    }

    return NextResponse.json({ error: 'Invalid admin username or password' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}
