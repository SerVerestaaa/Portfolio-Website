import { NextResponse } from 'next/server';

const recipientEmail = 'jccamacho119@gmail.com';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ success: false, error: 'Request body must be an object.' }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  const { name, email, organization, inquiryType, subject, message } = fields;

  if (typeof name !== 'string' || !name.trim()) {
    return NextResponse.json({ success: false, error: 'Name is required.' }, { status: 400 });
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ success: false, error: 'A valid email address is required.' }, { status: 400 });
  }
  if (organization !== undefined && typeof organization !== 'string') {
    return NextResponse.json({ success: false, error: 'Organization must be text.' }, { status: 400 });
  }
  if (typeof inquiryType !== 'string' || !inquiryType.trim()) {
    return NextResponse.json({ success: false, error: 'Inquiry type is required.' }, { status: 400 });
  }
  if (typeof subject !== 'string' || !subject.trim()) {
    return NextResponse.json({ success: false, error: 'Subject is required.' }, { status: 400 });
  }
  if (typeof message !== 'string' || message.trim().length < 15) {
    return NextResponse.json({ success: false, error: 'Message must be at least 15 characters long.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[CONTACT_EMAIL_NOT_CONFIGURED] RESEND_API_KEY is missing.');
    return NextResponse.json({
      success: false,
      error: 'Email delivery is not configured yet. Please email directly at jccamacho119@gmail.com.',
    }, { status: 503 });
  }

  const safeName = escapeHtml(name.trim());
  const safeEmail = escapeHtml(email.trim());
  const safeOrganization = escapeHtml(typeof organization === 'string' && organization.trim() ? organization.trim() : 'Not provided');
  const safeInquiryType = escapeHtml(inquiryType.trim());
  const safeSubject = escapeHtml(subject.trim());
  const safeMessage = escapeHtml(message.trim());

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'JC Camacho Portfolio <onboarding@resend.dev>',
        to: [recipientEmail],
        reply_to: email.trim(),
        subject: `[Portfolio Inquiry - ${inquiryType.trim()}] ${subject.trim()}`,
        html: `
          <h2>New Portfolio Contact Inquiry</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Organization / Company:</strong> ${safeOrganization}</p>
          <p><strong>Inquiry Type:</strong> ${safeInquiryType}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${safeMessage}</p>
        `,
      }),
    });

    if (!resendResponse.ok) {
      const errorDetails = await resendResponse.text();
      console.error('[RESEND_ERROR]', {
        status: resendResponse.status,
        details: errorDetails,
      });
      return NextResponse.json({
        success: false,
        error: 'Email delivery failed. Please email directly at jccamacho119@gmail.com.',
      }, { status: 502 });
    }

    return NextResponse.json({
      success: true,
      message: 'Your message has been sent to Jhosua Carl Camacho. You can expect a reply by email.',
    });
  } catch (error: unknown) {
    console.error('[CONTACT_EMAIL_ERROR]', error);
    return NextResponse.json({
      success: false,
      error: 'Unable to send your message right now. Please email directly at jccamacho119@gmail.com.',
    }, { status: 502 });
  }
}
