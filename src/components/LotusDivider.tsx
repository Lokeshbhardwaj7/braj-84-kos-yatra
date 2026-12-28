export function LotusDivider({ className = '', width = 'w-56' }: { className?: string; width?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${width} mx-auto ${className}`} aria-hidden="true">
      <div className="h-[1.2px] flex-1 bg-gradient-to-r from-transparent via-brass-500 to-sindoor-800/70" />
      <svg width="34" height="18" viewBox="0 0 40 20" fill="none" className="shrink-0">
        <path d="M20 2C17.2 6.5 17.2 12 20 16.5C22.8 12 22.8 6.5 20 2Z" fill="#661016" />
        <path d="M19 15.5C15 10.5 10 9.5 6 11.5C10 14.5 14.5 16.5 19 15.5Z" fill="#B08436" />
        <path d="M21 15.5C25 10.5 30 9.5 34 11.5C30 14.5 25.5 16.5 21 15.5Z" fill="#B08436" />
        <circle cx="3.2" cy="12" r="1.4" fill="#661016" />
        <circle cx="36.8" cy="12" r="1.4" fill="#661016" />
      </svg>
      <div className="h-[1.2px] flex-1 bg-gradient-to-l from-transparent via-brass-500 to-sindoor-800/70" />
    </div>
  );
}

export function SmallRosette() {
  return (
    <svg width="13" height="13" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M9 1L11 7L17 9L11 11L9 17L7 11L1 9L7 7L9 1Z" fill="#B08436" stroke="#661016" strokeWidth="0.9" />
      <circle cx="9" cy="9" r="1.8" fill="#661016" />
    </svg>
  );
}
