import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { prisma } from './db.js'
import { contactSchema, leadsQuerySchema, updateLeadStatusSchema } from './validation.js'
import { sendContactEmail } from './email.js'

const app = express()
const port = Number(process.env.PORT || 4000)
const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173'
const adminApiKey = process.env.ADMIN_API_KEY || ''

app.use(
  cors({
    origin: allowedOrigin,
  }),
)
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'zorquix-backend' })
})

app.post('/api/contact', async (req, res) => {
  const parsed = contactSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: 'Validation failed',
      details: parsed.error.flatten(),
    })
  }

  try {
    const input = parsed.data
    const lead = await prisma.contactLead.create({
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        service: input.service,
        message: input.message,
        source: 'website',
      },
    })

    const emailResult = await sendContactEmail(lead)
    await prisma.contactLead.update({
      where: { id: lead.id },
      data: {
        emailSent: emailResult.sent,
        emailError: emailResult.error || null,
      },
    })

    return res.status(201).json({
      ok: true,
      leadId: lead.id,
      emailSent: emailResult.sent,
      emailSkipped: emailResult.skipped ?? false,
    })
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Unexpected server error'
    return res.status(500).json({ ok: false, error: msg })
  }
})

app.get('/api/leads', async (req, res) => {
  if (!adminApiKey || req.headers['x-api-key'] !== adminApiKey) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' })
  }

  const parsed = leadsQuerySchema.safeParse(req.query)
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: 'Invalid query parameters',
      details: parsed.error.flatten(),
    })
  }

  const { page, limit, status, search } = parsed.data
  const where = {
    ...(status ? { status } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search } },
            { email: { contains: search } },
            { phone: { contains: search } },
            { service: { contains: search } },
          ],
        }
      : {}),
  }

  const [leads, total] = await Promise.all([
    prisma.contactLead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.contactLead.count({ where }),
  ])

  return res.json({
    ok: true,
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    leads,
  })
})

app.patch('/api/leads/:id/status', async (req, res) => {
  if (!adminApiKey || req.headers['x-api-key'] !== adminApiKey) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' })
  }

  const parsed = updateLeadStatusSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: 'Validation failed',
      details: parsed.error.flatten(),
    })
  }

  try {
    const updated = await prisma.contactLead.update({
      where: { id: req.params.id },
      data: {
        status: parsed.data.status,
        notes: parsed.data.notes || null,
      },
    })
    return res.json({ ok: true, lead: updated })
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Unexpected server error'
    return res.status(500).json({ ok: false, error: msg })
  }
})

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`)
})

