export function Loading({ fullscreen = false, message = 'Loading...' }) {
  if (fullscreen) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        zIndex: 9999
      }}>
        <div style={{ textAlign: 'center' }}>
          <div className="loading-spinner"></div>
          <p style={{ marginTop: '1rem', color: 'var(--text-gray)' }}>{message}</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: 'var(--text-gray)'
    }}>
      <div className="loading-spinner" style={{ width: '16px', height: '16px' }}></div>
      <span>{message}</span>
    </div>
  )
}

export default Loading
