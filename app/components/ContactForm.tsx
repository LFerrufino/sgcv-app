'use client';

import { FormEvent, useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    setMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await response.json() as {error?: string};
      if (!response.ok) throw new Error(data.error || 'No fue posible enviar el mensaje.');
      form.reset();
      setStatus('sent');
      setMessage('¡Gracias! Su solicitud fue enviada. Nos pondremos en contacto pronto.');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'No fue posible enviar el mensaje.');
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-heading"><strong>Solicite información</strong><span>Todos los campos son obligatorios.</span></div>
    <div className="form-grid">
      <label><span>Nombre completo</span><input name="nombre" type="text" autoComplete="name" required minLength={3} placeholder="Su nombre"/></label>
      <label><span>Correo electrónico</span><input name="correo" type="email" autoComplete="email" required placeholder="correo@ejemplo.com"/></label>
      <label><span>Número de teléfono</span><input name="telefono" type="tel" autoComplete="tel" required minLength={8} placeholder="9999-9999"/></label>
      <label><span>Alcaldía o municipio</span><input name="municipio" type="text" autoComplete="organization" required minLength={2} placeholder="Nombre de la institución"/></label>
      <label className="full-field"><span>¿Cómo podemos ayudarle?</span><textarea name="mensaje" required minLength={10} rows={5} placeholder="Deseo solicitar una cotización y demostración del sistema..."/></label>
      <label className="honey-field" aria-hidden="true"><span>Empresa</span><input name="empresa" type="text" tabIndex={-1} autoComplete="off"/></label>
    </div>
    <button className="button gold-button submit-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando…' : 'Enviar solicitud'} <span>→</span></button>
    <p className={`form-status ${status}`} role="status" aria-live="polite">{message}</p>
    <small className="privacy-note">Sus datos serán utilizados únicamente para responder esta solicitud comercial.</small>
  </form>;
}
