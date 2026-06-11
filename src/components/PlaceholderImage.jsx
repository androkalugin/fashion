export default function PlaceholderImage({ label = '', aspectRatio = 'aspect-square', className = '' }) {
  return (
    <div className={`${aspectRatio} ${className} bg-stone-100 border border-stone-200 flex items-end overflow-hidden relative`}>
      <div className="absolute inset-0 bg-gradient-to-br from-stone-100 via-stone-200 to-stone-300 opacity-60" />
      {label && (
        <span className="relative z-10 label-caps m-4 text-stone-400 text-[10px]">{label}</span>
      )}
    </div>
  )
}
