import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { readFile } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const noCacheHeaders = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Vercel-CDN-Cache-Control': 'no-store',
  'Pragma': 'no-cache',
  'Expires': '0',
};

export async function GET(req: NextRequest) {
  try {
    // 1. Lookup profile from DB or fallback
    let resumeUrl: string | null = null;
    try {
      const profile = await prisma.profile.findFirst();
      resumeUrl = profile?.resumeUrl || null;
    } catch (e) {
      console.warn('Prisma lookup failed, falling back to static resume:', e);
    }

    if (!resumeUrl || resumeUrl.startsWith('file:')) {
      resumeUrl = '/uploads/Md_Shihabul_Islam_Resume.pdf';
    }

    const fallbackPath = join(process.cwd(), 'public', 'uploads', 'Md_Shihabul_Islam_Resume.pdf');

    // A. Base64 Data URL
    if (resumeUrl && resumeUrl.startsWith('data:')) {
      const parts = resumeUrl.split(',');
      const meta = parts[0];
      const base64Data = parts[1] || '';
      const mimeMatch = meta.match(/:(.*?);/);
      const mimeType = mimeMatch ? mimeMatch[1] : 'application/pdf';
      const fileBuffer = Buffer.from(base64Data, 'base64');

      return new NextResponse(fileBuffer as unknown as BodyInit, {
        headers: {
          'Content-Type': mimeType,
          'Content-Disposition': 'inline; filename="Md_Shihabul_Islam_Resume.pdf"',
          ...noCacheHeaders,
        },
      });
    }

    // B. Relative path in public/
    if (resumeUrl && resumeUrl.startsWith('/') && !resumeUrl.startsWith('//')) {
      const filePath = join(process.cwd(), 'public', resumeUrl);
      if (existsSync(filePath)) {
        const fileBuffer = await readFile(filePath);
        return new NextResponse(fileBuffer as unknown as BodyInit, {
          headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'inline; filename="Md_Shihabul_Islam_Resume.pdf"',
            ...noCacheHeaders,
          },
        });
      }
    }

    // C. External URL
    if (resumeUrl && (resumeUrl.startsWith('http://') || resumeUrl.startsWith('https://'))) {
      return NextResponse.redirect(resumeUrl, 302);
    }

    // D. Default fallback file
    if (existsSync(fallbackPath)) {
      const fileBuffer = await readFile(fallbackPath);
      return new NextResponse(fileBuffer as unknown as BodyInit, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'inline; filename="Md_Shihabul_Islam_Resume.pdf"',
          ...noCacheHeaders,
        },
      });
    }

    return NextResponse.json({ error: 'Resume PDF not found' }, { status: 404, headers: noCacheHeaders });
  } catch (error) {
    console.error('Error viewing resume:', error);
    return NextResponse.json({ error: 'Failed to display resume' }, { status: 500, headers: noCacheHeaders });
  }
}
