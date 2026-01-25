import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { pdfPath } = await request.json();

    // Validate pdfPath
    if (!pdfPath || !pdfPath.startsWith('/')) {
      return NextResponse.json({ error: 'Invalid PDF path' }, { status: 400 });
    }

    // Get the absolute path to the PDF file
    const absolutePath = path.join(process.cwd(), 'public', pdfPath);

    // Check if file exists
    if (!fs.existsSync(absolutePath)) {
      return NextResponse.json({ error: 'PDF not found' }, { status: 404 });
    }

    // Read the file
    const fileBuffer = fs.readFileSync(absolutePath);

    // Send email notification (no email required from user)
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: 'contact@mahaarsolutions.com',
        subject: `New PDF Download: ${path.basename(pdfPath)}`,
        text: `
New PDF download request for: ${pdfPath}

File: ${path.basename(pdfPath)}
Downloaded at: ${new Date().toISOString()}
        `,
        html: `
<h2>New PDF Download</h2>
<p><strong>File:</strong> ${path.basename(pdfPath)}</p>
<p><strong>Path:</strong> ${pdfPath}</p>
<p><strong>Downloaded at:</strong> ${new Date().toLocaleString()}</p>
        `,
      });
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError);
      // Continue with download even if email fails
    }

    // Return the PDF file
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${path.basename(pdfPath)}"`,
      },
    });
  } catch (error) {
    console.error('Download error:', error);
    return NextResponse.json(
      { error: 'Failed to process download' },
      { status: 500 }
    );
  }
} 