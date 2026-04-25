export function Alert({ type = 'info', title, message, onClose = null }) {
  return (
    <div className={`alert alert-${type}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
      <div>
        {title && <strong>{title}</strong>}
        {message && <p style={{ margin: title ? '0.5rem 0 0 0' : 0 }}>{message}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.25rem',
            color: 'inherit'
          }}
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Alert
