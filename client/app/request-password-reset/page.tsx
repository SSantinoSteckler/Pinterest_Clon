'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import PinterestLogo from '../interfaces/components/icons/PinterestLogo';
import { URLDOMAIN } from '../interfaces/helpers/urldomain';

export default function RequestPasswordResetPage() {
  const [emailAddress, setEmailAddress] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');
    try {
      const response = await fetch(`${URLDOMAIN}/auth/recover-account`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailAddress }),
      });
      if (!response.ok) throw new Error('Request failed');
      setMessage('Si existe una cuenta con ese correo, recibirás un enlace para restablecer la contraseña.');
    } catch {
      setMessage('No pudimos enviar el correo. Intentá de nuevo más tarde.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className='min-h-screen w-full flex items-center justify-center bg-searchBg p-4'>
      <div className='w-full max-w-md rounded-3xl bg-white p-8 shadow-lg flex flex-col items-center gap-4'>
        <PinterestLogo classProps='w-10 h-10' />
        <h1 className='text-2xl font-semibold text-center'>Recuperar cuenta</h1>
        <p className='text-sm text-center'>Ingresá el correo de tu cuenta para recibir un enlace de recuperación.</p>
        <form onSubmit={handleSubmit} className='w-full flex flex-col gap-3'>
          <label htmlFor='recovery-email' className='text-sm font-medium'>Correo electrónico</label>
          <input id='recovery-email' type='email' autoComplete='email' value={emailAddress} onChange={(event) => setEmailAddress(event.target.value)} required className='border rounded-lg p-3' />
          <button type='submit' disabled={submitting} className='bg-redPinterestBg text-white rounded-full p-3 font-semibold disabled:opacity-50'>
            {submitting ? 'Enviando...' : 'Enviar enlace'}
          </button>
        </form>
        {message && <p role='status' className='text-sm text-center'>{message}</p>}
        <Link href='/' className='text-sm underline'>Volver al inicio</Link>
      </div>
    </section>
  );
}
