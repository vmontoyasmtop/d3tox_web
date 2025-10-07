import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { nombre, email, telefono, mensaje } = await request.json()

    // Validación básica
    if (!nombre || !email || !mensaje) {
      return NextResponse.json(
        { error: 'Por favor completa todos los campos requeridos' },
        { status: 400 }
      )
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Por favor ingresa un email válido' },
        { status: 400 }
      )
    }

    // Por ahora simularemos el envío exitoso
    // En producción aquí iría la lógica de Resend
    console.log('Nueva inscripción:', { nombre, email, telefono, mensaje })

    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 1000))

    return NextResponse.json(
      {
        message: 'Solicitud enviada exitosamente. Nos pondremos en contacto contigo pronto.',
        success: true
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error al procesar solicitud:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor. Por favor intenta más tarde.' },
      { status: 500 }
    )
  }
}
