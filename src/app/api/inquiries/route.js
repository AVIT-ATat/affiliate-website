import { NextResponse } from 'next/server'
import { z } from 'zod'
import sanitizeHtml from 'sanitize-html'
import { LRUCache } from 'lru-cache'
import fetch from 'node-fetch'

// Validation schema (update as per actual form fields)
// All grouped fields are optional to support 'Something Else' flow
const inquirySchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(100),
  phone: z.string().max(32).optional().nullable(),
  company: z.string().max(100).optional().nullable(),
  jobTitle: z.string().max(100).optional().nullable(),
  industry: z.string().max(50).optional().nullable(),
  otherIndustry: z.string().max(50).optional().nullable(),
  interest: z.string().max(500),
  otherInterest: z.string().max(500).optional().nullable(),
  preferredTime: z.array(z.string().max(32)).optional().nullable(),
  message: z.string().max(1000).optional().nullable(),
  businessDescription: z.string().max(1000).optional().nullable(),
  projectGoals: z.string().max(1000).optional().nullable(),
  targetAudience: z.string().max(1000).optional().nullable(),
  previousExperience: z.string().max(1000).optional().nullable(),
  branding: z.string().max(1000).optional().nullable(),
  contentReady: z.string().max(1000).optional().nullable(),
  inspiration: z.string().max(1000).optional().nullable(),
  existingPlatforms: z.string().max(1000).optional().nullable(),
  dates: z.string().max(1000).optional().nullable(),
  budget: z.string().max(1000).optional().nullable(),
  communication: z.string().max(1000).optional().nullable(),
  additionalNotes: z.string().max(1000).optional().nullable(),
}).passthrough()

// Rate limiting: 5 requests per IP per hour
const rateLimit = new LRUCache({
  max: 10000,
  ttl: 1000 * 60 * 60 // 1 hour
})
const RATE_LIMIT_MAX = 5

function sanitizeAllFields(obj) {
  const result = {}
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      result[key] = sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    } else {
      result[key] = value
    }
  }
  return result
}

// --- Email Template Helper ---
// Map of all grouped field keys to their full question labels
const fieldLabelMap = {
  businessDescription: "Can you briefly describe your business and what you offer?",
  projectGoals: "What are your main goals for this project?",
  targetAudience: "Who is your target audience or ideal customer?",
  previousExperience: "Have you previously worked with a freelancer/agency for this type of service?",
  branding: "Do you have existing branding (logo, colours, fonts) you'd like us to follow?",
  contentReady: "Do you have content ready, or would you need help creating it?",
  inspiration: "Are there any examples or competitors’ websites/socials you like for inspiration?",
  existingPlatforms: "Do you have access to any existing platforms you'd like us to work with?",
  dates: "What’s your preferred start date and ideal launch/completion date?",
  budget: "Do you have a budget range in mind for this project?",
  communication: "What’s your preferred method of communication?",
  additionalNotes: "Is there anything else you'd like us to know before we get started?",
};

function inquiryEmailTemplate(data) {
  // List of fields to display first, in order
  const mainFields = [
    { label: "Name", key: "name" },
    { label: "Email", key: "email" },
    { label: "Phone", key: "phone" },
    { label: "Company", key: "company" },
    { label: "Interest", key: "interest" },
  ];

  // Render main fields first
  let rows = mainFields.map(f => {
    let value = data[f.key];
    // Remove industry special handling
    if (f.key === "interest") {
      // If multiple interests selected, show all
      let interests = data.interest;
      if (Array.isArray(interests)) {
        value = interests.length ? interests.join(", ") : "-";
      } else if (typeof interests === "string" && interests.includes(",")) {
        value = interests.split(",").map(s => s.trim()).join(", ");
      } else if (interests === "Other" && data.otherInterest) {
        value = data.otherInterest;
      } else {
        value = interests || "-";
      }
    }
    if (!value) value = "-";
    return `<tr style="height: 32px;"><td style="font-weight:bold; vertical-align:top; padding-bottom: 12px;">${f.label}:</td><td style="padding-bottom: 12px; word-break: break-word; white-space: normal;">${value}</td></tr>`;
  }).join("");

  // Render any extra fields not in mainFields
  Object.keys(data).forEach(key => {
    if (key === 'industry') return; // do not show industry in email
    if (!mainFields.find(f => f.key === key) && data[key] !== undefined && data[key] !== null && data[key] !== "") {
      let value = data[key];
      if (Array.isArray(value)) {
        value = value.length ? value.join(", ") : "-";
      } else if (typeof value === "object") {
        value = Object.keys(value).length ? JSON.stringify(value) : "-";
      }
      // Use custom label for 'otherInterest', otherwise use full label if available, otherwise fallback to key
      const label = key === 'otherInterest' ? 'What can we help you with?' : (fieldLabelMap[key] || key);
      rows += `<tr style="height: 32px;"><td style="font-weight:bold; vertical-align:top; padding-bottom: 12px;">${label}:</td><td style="padding-bottom: 12px; word-break: break-word; white-space: normal;">${value}</td></tr>`;
    }
  });

  return `
    <div style="font-family: Arial, sans-serif; color: #222; text-align: left; margin:0; padding:0;">
      <style>
        @media only screen and (max-width: 600px) {
          .inquiry-container { padding: 8px !important; }
          .inquiry-table, .inquiry-table td { font-size: 16px !important; }
        }
      </style>
      <div class="inquiry-container" style="max-width:600px; margin:0 auto; padding:24px 16px; background:#fff; border-radius:8px; box-shadow:0 2px 8px #0001;">
        <h2 style="color: #0056b3; text-align: center; font-size: 1.5em; margin-bottom: 24px;">New Inquiry Received</h2>
        <table class="inquiry-table" style="width: 100%; border-collapse: collapse; text-align: left; background: #fff;">
          ${rows}
        </table>
        <hr style="margin: 24px 0; border: none; border-top: 1px solid #eee;">
        <small style="color: #888;">This email was sent automatically from the Avance IT website inquiry form.</small>
      </div>
    </div>
  `;
}

async function getGraphToken() {
  const res = await fetch(`https://login.microsoftonline.com/${process.env.GRAPH_TENANT_ID}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.GRAPH_CLIENT_ID,
      client_secret: process.env.GRAPH_CLIENT_SECRET,
      scope: 'https://graph.microsoft.com/.default',
      grant_type: 'client_credentials'
    })
  })
  const data = await res.json()
  if (!data.access_token) {
    console.error('[INQUIRY] Microsoft Graph token error response:', data)
    throw new Error('Failed to obtain Microsoft Graph token')
  }
  return data.access_token
}

async function sendMailViaGraph(token, from, to, subject, body) {
  const mail = {
    message: {
      subject,
      body: {
        contentType: 'HTML',
        content: body
      },
      toRecipients: [{ emailAddress: { address: to } }],
      from: { emailAddress: { address: from } }
    },
    saveToSentItems: 'false'
  }
  const res = await fetch(`https://graph.microsoft.com/v1.0/users/${from}/sendMail`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(mail)
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Graph sendMail failed: ${err}`)
  }
}

// Handle CORS preflight requests
export async function OPTIONS(request) {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
    },
  });
}

export async function POST(request) {
  try {
    if (request.method && request.method !== 'POST') {
      return NextResponse.json({ error: 'Method Not Allowed' }, { status: 405, headers: { 'Access-Control-Allow-Origin': '*' } });
    }
    // Rate limiting by IP
    const ip = request.headers.get('x-forwarded-for') || request.ip || 'unknown'
    const count = rateLimit.get(ip) || 0
    if (count >= RATE_LIMIT_MAX) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429, headers: { 'Access-Control-Allow-Origin': '*' } })
    }
    rateLimit.set(ip, count + 1)

    // Parse and validate the request body
    const body = await request.json()
    // Log the entire received request body for debugging
    console.log('DEBUG: Received inquiry POST body:', JSON.stringify(body, null, 2));
    // Validate body
    const result = inquirySchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json({ error: 'Invalid request data' }, { status: 400, headers: { 'Access-Control-Allow-Origin': '*' } })
    }
    const validatedData = result.data

    // Validate origin (same codebase)
    const origin = request.headers.get('origin') || ''
    if (process.env.NODE_ENV === 'production' && !origin.includes('avanceit.com.au')) {
      return NextResponse.json({ error: 'Invalid request origin' }, { status: 403, headers: { 'Access-Control-Allow-Origin': '*' } })
    }

    // Sanitize all fields
    const sanitizedData = sanitizeAllFields(validatedData)

    // Get Graph token and send mail
    const token = await getGraphToken()
    await sendMailViaGraph(
      token,
      process.env.GRAPH_MAIL_FROM,
      process.env.GRAPH_MAIL_TO,
      'New Inquiry from Avance IT Website',
      inquiryEmailTemplate(sanitizedData)
    )

    return NextResponse.json({ 
      message: 'Inquiry submitted and emailed successfully' 
    }, { 
      status: 200, 
      headers: { 'Access-Control-Allow-Origin': '*' } 
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('[INQUIRY] Validation error:', error.errors);
    } else if (error.message?.includes('Graph token')) {
      console.error('[INQUIRY] Token acquisition error:', error);
    } else if (error.message?.includes('Graph sendMail')) {
      console.error('[INQUIRY] Email sending error:', error);
    } else {
      console.error('[INQUIRY] Unknown error:', error);
    }
    return NextResponse.json({ 
      error: 'Invalid request data or email failed' 
    }, { 
      status: 400, 
      headers: { 'Access-Control-Allow-Origin': '*' } 
    })
  }
}
