import { NextResponse } from 'next/server';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number) {
  return String(value ?? '').trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    if (clean(body.empresa, 100)) return NextResponse.json({ok: true});

    const nombre = clean(body.nombre, 120);
    const correo = clean(body.correo, 160);
    const telefono = clean(body.telefono, 40);
    const municipio = clean(body.municipio, 160);
    const mensaje = clean(body.mensaje, 3000);

    if (nombre.length < 3 || !emailPattern.test(correo) || telefono.length < 8 || municipio.length < 2 || mensaje.length < 10) {
      return NextResponse.json({error: 'Revise la información ingresada e inténtelo nuevamente.'}, {status: 400});
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({error: 'El envío por correo estará disponible al publicar el sitio. Mientras tanto, puede escribirnos por WhatsApp.'}, {status: 503});
    }

    const destination = process.env.CONTACT_TO_EMAIL || 'luia4109@gmail.com';
    const sender = process.env.CONTACT_FROM_EMAIL || 'SGCV Web <onboarding@resend.dev>';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json'},
      body: JSON.stringify({
        from: sender,
        to: [destination],
        reply_to: correo,
        subject: `Solicitud SGCV — ${municipio}`,
        text: `Nueva solicitud desde el sitio SGCV\n\nNombre: ${nombre}\nCorreo: ${correo}\nTeléfono: ${telefono}\nAlcaldía o municipio: ${municipio}\n\nMensaje:\n${mensaje}`,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({error: 'No fue posible enviar la solicitud. Puede contactarnos directamente por WhatsApp.'}, {status: 502});
    }

    return NextResponse.json({ok: true});
  } catch {
    return NextResponse.json({error: 'No fue posible procesar la solicitud.'}, {status: 400});
  }
}
