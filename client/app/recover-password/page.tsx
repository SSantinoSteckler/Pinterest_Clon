'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import ModalStyled from '../interfaces/components/Basic/ModalStyled';
import PinterestLogo from '../interfaces/components/icons/PinterestLogo';
import { RecoverPasswordSchema } from '../infrastructure/schemas/validation-form';
import { URLDOMAIN } from '../interfaces/helpers/urldomain';

export default function PasswordResetPage() {
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [complete, setComplete] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setToken(new URLSearchParams(window.location.search).get('token') || '');
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');

    if (!token) {
      setMessage('El enlace de recuperación no es válido.');
      return;
    }
    const validation = RecoverPasswordSchema.safeParse({ password });
    if (!validation.success) {
      setMessage(validation.error.issues[0]?.message || 'Contraseña no válida.');
      return;
    }
    if (password !== confirmation) {
      setMessage('Las contraseñas no coinciden.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${URLDOMAIN}/auth/reset-password`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      if (!response.ok) {
        setMessage('El enlace venció o ya fue utilizado. Solicitá uno nuevo.');
        return;
      }
      setComplete(true);
      setMessage('Contraseña actualizada. Ya podés iniciar sesión.');
    } catch {
      setMessage('No pudimos conectar con el servidor. Intentá de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className='bg-Feed bg-cover min-h-screen flex justify-center items-center w-full'>
      <div className='absolute inset-0 bg-black opacity-50 z-0' />
      <ModalStyled classProps='relative z-50 max-w-[425px] px-6 bg-white py-7 bottom-5 shadow-lg rounded-[30px] flex flex-col items-center gap-3'>
        <PinterestLogo classProps='w-10 h-10' />
        <h1 className='text-2xl font-semibold text-center'>Restablecer contraseña</h1>
        {complete ? (
          <Link href='/' className='text-redPinterestBg font-semibold'>Ir al inicio</Link>
        ) : (
          <form onSubmit={handleSubmit} className='w-full flex flex-col gap-3'>
            <label className='text-sm font-medium' htmlFor='new-password'>Nueva contraseña</label>
            <input id='new-password' type='password' autoComplete='new-password' value={password} onChange={(event) => setPassword(event.target.value)} required className='border rounded-lg p-3' />
            <label className='text-sm font-medium' htmlFor='confirm-password'>Confirmar contraseña</label>
            <input id='confirm-password' type='password' autoComplete='new-password' value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required className='border rounded-lg p-3' />
            <button type='submit' disabled={submitting} className='bg-redPinterestBg text-white rounded-full p-3 font-semibold disabled:opacity-50'>
              {submitting ? 'Guardando...' : 'Guardar contraseña'}
            </button>
          </form>
        )}
        {message && <p role='status' className='text-center text-sm'>{message}</p>}
      </ModalStyled>
    </section>
  );
}
