import Link from 'next/link'

export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', textAlign: 'center', background: '#080B12', color: '#F5F7FA' }}>
      <div>
        <p style={{ color: '#00D4FF' }}>404 / Signal Lost</p>
        <h1 style={{ fontSize: '64px', margin: '12px 0' }}>Not found</h1>
        <Link href="/" style={{ color: '#00D4FF' }}>Return to portfolio</Link>
      </div>
    </main>
  )
}
