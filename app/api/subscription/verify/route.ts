import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

// Verify a Gumroad purchase for a given email using the Gumroad API.
// Gumroad's /v2/products/<id>/users endpoint returns licensees for a product.
// We match by email to confirm an active subscription/sale.
export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get('email')
  const productId = process.env.GUMROAD_PRODUCT_ID
  const apiKey = process.env.GUMROAD_API_KEY

  if (!email || !productId || !apiKey) {
    return NextResponse.json({ subscribed: false, error: 'missing_params' }, { status: 400 })
  }

  try {
    const res = await fetch(`https://api.gumroad.com/v2/products/${productId}/users`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    })
    if (!res.ok) {
      return NextResponse.json({ subscribed: false, error: 'gumroad_error' }, { status: 502 })
    }
    const data = await res.json()
    const users: any[] = data.users || []
    const match = users.find(
      (u) => u.email?.toLowerCase() === email.toLowerCase() && u.purchase_disabled === false
    )
    return NextResponse.json({ subscribed: !!match })
  } catch {
    return NextResponse.json({ subscribed: false, error: 'verify_failed' }, { status: 500 })
  }
}
