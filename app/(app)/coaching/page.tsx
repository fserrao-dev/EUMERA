import { db } from '@/lib/db'
import { auth } from '@/lib/auth'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'

export default async function CoachingPage() {
  const session = await auth()
  const user = session!.user as any

  const sesiones = await db.sesionCoaching.findMany({
    orderBy: { fecha: 'desc' },
    include: {
      agente: true,
      coach: true,
      compromisos: true,
    },
  })

  const estadoBadge = (estado: string) => {
    switch (estado) {
      case 'REALIZADA': return <span className="badge badge-green">Realizada</span>
      case 'PENDIENTE': return <span className="badge badge-yellow">Pendiente</span>
      case 'CANCELADA': return <span className="badge badge-red">Cancelada</span>
      default: return null
    }
  }

  const tipoBadge = (tipo: string) => {
    switch (tipo) {
      case 'INDIVIDUAL': return <span className="badge badge-purple">Individual</span>
      case 'GRUPAL': return <span className="badge badge-blue">Grupal</span>
      case 'SEGUIMIENTO': return <span className="badge badge-orange">Seguimiento</span>
      default: return null
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Coaching</h1>
          <p className="page-sub">Sesiones de coaching y seguimiento de compromisos</p>
        </div>
        <Link href="/coaching/nueva" className="btn btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
          Nueva sesión
        </Link>
      </div>

      {/* Stats rápidas */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '1.5rem' }}>
        {[
          { label: 'Total sesiones', value: sesiones.length, color: '#6366f1' },
          { label: 'Realizadas', value: sesiones.filter(s => s.estado === 'REALIZADA').length, color: '#10b981' },
          { label: 'Compromisos totales', value: sesiones.reduce((a,s) => a + s.compromisos.length, 0), color: '#f59e0b' },
          { label: 'Compromisos cumplidos', value: sesiones.reduce((a,s) => a + s.compromisos.filter(c => c.estado === 'CUMPLIDO').length, 0), color: '#0ea5e9' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize: 26, fontWeight: 700, color: s.color, fontFamily: 'Syne, sans-serif' }}>{s.value}</div>
            <div style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Agente</th>
                <th>Campaña</th>
                <th>Fecha</th>
                <th>Tipo</th>
                <th>Coach</th>
                <th>Compromisos</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {sesiones.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem' }}>Sin sesiones registradas. ¡Creá la primera!</td></tr>
              )}
              {sesiones.map(s => (
                <tr key={s.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#ede9fe', color: '#5b21b6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, flexShrink: 0 }}>
                        {s.agente.nombre[0]}{s.agente.apellido[0]}
                      </div>
                      <span style={{ fontWeight: 500 }}>{s.agente.nombre} {s.agente.apellido}</span>
                    </div>
                  </td>
                  <td>{s.agente.campania}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{formatDate(s.fecha)}</td>
                  <td>{tipoBadge(s.tipo)}</td>
                  <td style={{ fontSize: 13, color: '#6b7280' }}>{s.coach.name}</td>
                  <td>
                    <div style={{ fontSize: 13 }}>
                      <span style={{ color: '#10b981', fontWeight: 500 }}>{s.compromisos.filter(c=>c.estado==='CUMPLIDO').length}</span>
                      <span style={{ color: '#d1d5db' }}> / {s.compromisos.length}</span>
                    </div>
                  </td>
                  <td>{estadoBadge(s.estado)}</td>
                  <td>
                    <Link href={`/coaching/${s.id}`} className="btn btn-ghost btn-sm">Ver</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
