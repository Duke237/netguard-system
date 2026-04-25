export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick = null,
  type = 'button',
  className = '',
  style = {}
}) {
  const baseClass = `btn btn-${variant}`
  const sizeClass = size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : ''
  const disabledClass = disabled ? 'button-loading' : ''

  return (
    <button
      type={type}
      className={`${baseClass} ${sizeClass} ${disabledClass} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      style={style}
    >
      {loading && <div className="loading-spinner" style={{ width: '14px', height: '14px' }} />}
      <span style={{ opacity: loading ? 0.7 : 1 }}>{children}</span>
    </button>
  )
}

export default Button
