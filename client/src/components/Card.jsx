export function Card({ children, className = '', onClick = null, style = {} }) {
  return (
    <div
      className={`card ${className}`}
      onClick={onClick}
      style={{
        cursor: onClick ? 'pointer' : 'default',
        ...style
      }}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children }) {
  return (
    <div style={{
      marginBottom: 'var(--spacing-lg)',
      paddingBottom: 'var(--spacing-lg)',
      borderBottom: '1px solid var(--border-light)'
    }}>
      {children}
    </div>
  )
}

export function CardBody({ children }) {
  return <div>{children}</div>
}

export function CardFooter({ children }) {
  return (
    <div style={{
      marginTop: 'var(--spacing-lg)',
      paddingTop: 'var(--spacing-lg)',
      borderTop: '1px solid var(--border-light)',
      display: 'flex',
      gap: 'var(--spacing-md)',
      justifyContent: 'flex-end'
    }}>
      {children}
    </div>
  )
}

export default Card
