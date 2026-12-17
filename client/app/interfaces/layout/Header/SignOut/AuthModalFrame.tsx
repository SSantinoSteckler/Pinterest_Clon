interface AuthModalFrameProps {
  children: React.ReactNode;
  label: string;
  onDismiss?: () => void;
  className?: string;
}

const AuthModalFrame = ({ children, label, onDismiss, className = '' }: AuthModalFrameProps) => (
  <div className='fixed inset-0 z-[200] overflow-y-auto overscroll-contain px-3 py-4 sm:py-6'>
    {onDismiss ? (
      <button
        type='button'
        aria-label='Cerrar ventana'
        className='fixed inset-0 bg-black/50'
        onClick={onDismiss}
      />
    ) : (
      <div className='fixed inset-0 bg-black/50' aria-hidden='true' />
    )}
    <div className='relative z-10 flex min-h-full items-center justify-center pointer-events-none'>
      <div
        role='dialog'
        aria-modal='true'
        aria-label={label}
        className={`pointer-events-auto relative w-full max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[24px] bg-white px-5 py-5 shadow-lg dark:bg-gray-800 sm:px-7 sm:py-7 ${className}`}
      >
        {children}
      </div>
    </div>
  </div>
);

export default AuthModalFrame;
