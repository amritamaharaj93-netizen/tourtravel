export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-start';
  return (
    <div className={`mb-5 ${alignClass}`} style={{ maxWidth: align === 'center' ? '680px' : 'none' }}>
      {eyebrow && (
        <span
          className="eyebrow-badge mb-3"
          style={
            light
              ? { backgroundColor: 'rgba(242, 232, 213, 0.2)', color: '#F2E8D5' }
              : undefined
          }
        >
          {eyebrow}
        </span>
      )}
      <h2
        className="display-6 fw-bold mb-3"
        style={{ color: light ? '#FFFFFF' : '#102A43' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mb-0 fs-6"
          style={{ color: light ? 'rgba(255,255,255,0.78)' : '#486581' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
