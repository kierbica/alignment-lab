import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

// Gumroad webhook receiver. Gumroad POSTs a form-encoded payload on purchase.
// We verify the sale is for our product and could store Pro status here.
// For a stateless setup we rely on the /api/subscription/verify polling flow,
// but this route logs + can be extended to write to a DB/KV.
export async function POST(req: NextRequest) {
  try {
    const body = await req.formData()
    const productId = body.get('product_id')?.toString()
    const email = body.get('email')?.toString()
    const saleId = body.get('sale_id')?.toString()

    const expected = process.env.GUMROAD_PRODUCT_ID
    if (expected && productId && productId !== expected) {
      return NextResponse.json({ ok: false, reason: 'product_mismatch' }, { status: 200 })
    }

    // In a full deployment, persist { email, saleId, pro: true, since: Date.now() }
    // to your store (Vercel KV / Postgres). The account page verifies via the
    // /api/subscription/verify endpoint which reads Gumroad's licensees list.
    console.log('[gumroad webhook] purchase', { productId, email, saleId })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
