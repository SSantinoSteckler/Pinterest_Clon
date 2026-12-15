import Link from 'next/link';

const messages: Record<string, string> = {
  configuration: 'El acceso con Google todavía no está configurado.',
  denied: 'Se canceló el acceso con Google.',
  expired: 'La solicitud caducó. Intentá de nuevo.',
  failed: 'No pudimos completar el acceso con Google. Intentá de nuevo.',
  'existing-account': 'Ya existe una cuenta con ese correo. Iniciá sesión con tu correo y contraseña.',
};

export default function GoogleAuthError({
  searchParams,
}: {
  searchParams: { reason?: string };
}) {
  const reason = searchParams.reason || 'failed';
  return (
    <section className='mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-5 px-6 text-center'>
      <h1 className='text-2xl font-semibold text-gray-900 dark:text-white'>Acceso con Google</h1>
      <p className='text-gray-700 dark:text-gray-200'>{messages[reason] || messages.failed}</p>
      <Link href='/' className='rounded-full bg-redPinterestBg px-6 py-2 font-semibold text-white'>Volver al inicio</Link>
    </section>
  );
}
