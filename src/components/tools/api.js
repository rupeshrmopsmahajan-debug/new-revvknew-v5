import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

export const ok = (data, status = 200) => NextResponse.json({ success: true, data }, { status });

export const fail = (message, status = 400, errors) =>
  NextResponse.json({ success: false, message, errors }, { status });

/** Returns an error response if the caller is not an admin, otherwise null. */
export function requireAdmin(request) {
  const expected = Buffer.from(process.env.ADMIN_API_KEY || '');
  const received = Buffer.from(request.headers.get('x-admin-key') || '');
  const valid =
    expected.length > 0 &&
    expected.length === received.length &&
    timingSafeEqual(expected, received);
  return valid ? null : fail('Unauthorized', 401);
}

export async function readJson(request) {
  try {
    const body = await request.json();
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

export function handleError(error) {
  if (error?.code === 'P2002') return fail('This slug already exists', 409);
  if (error?.code === 'P2025') return fail('Record not found', 404);
  if (error?.code === 'P2003') return fail('Move or delete its tools first', 409);
  console.error(error);
  return fail('Something went wrong', 500);
}
