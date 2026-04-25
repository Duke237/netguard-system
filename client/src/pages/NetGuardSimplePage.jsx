export default function NetGuardSimplePage({ title, subtitle }) {
  return (
    <div>
      <h1 className="ng-title" style={{ marginBottom: 10 }}>
        {title}
      </h1>
      <p style={{ color: '#98a2b3', fontSize: 18, fontWeight: 600, marginTop: 0 }}>{subtitle}</p>
    </div>
  )
}

