import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
})

export async function POST(request: NextRequest) {
  try {
    const { amount, currency = 'usd' } = await request.json()

    // Validar amount
    if (!amount || amount < 100) { // Mínimo $1.00
      return NextResponse.json(
        { error: 'El monto mínimo de donación es $1.00' },
        { status: 400 }
      )
    }

    // Crear payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount), // Stripe usa centavos
      currency: currency,
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        project: 'Proyecto Detox',
        purpose: 'Donación para ministerio',
      },
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
    })

  } catch (error) {
    console.error('Error creating payment intent:', error)
    return NextResponse.json(
      { error: 'Error al procesar la donación. Por favor intenta más tarde.' },
      { status: 500 }
    )
  }
}
