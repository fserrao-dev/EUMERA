import { db } from '@/lib/db'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'

export default async function EncuestasPage() {
  const encuestas = await db.encuesta.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      creador: true,
      preguntas: true,
      respuestas: true,
    },
  })

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Encuestas</h1>
          <p className="page-sub">Formularios de diagnóstico, clima y satisfacción</p>
        </div>
        <Link href="/encuestas/nueva" className="btn btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
          Nueva encuesta
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {encuestas.length === 0 && (
          <div className="card" style={{ textAlign: 'center', color: '#9ca3af', padding: '3rem' }}>
            Sin encuestas. ¡Creá la primera!
          </div>
        )}
        {encuestas.map(e => {
          const completadas = e.respuestas.filter(r => r.completada).length
          const total = e.respuestas.length

          return (
            <div key={e.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 600, margin: '0 0 4px', color: '#1e1b4b' }}>{e.titulo}</h3>
                  {e.descripcion && <p style={{ fontSize: 13, color: '#6b7280', margin: 0 }}>{e.descripcion}</p>}
                </div>
                <span className={e.activa ? 'badge badge-green' : 'badge badge-gray'}>
                  {e.activa ? 'Activa' : 'Cerrada'}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '1rem', fontSize: 13, color: '#6b7280' }}>
                <span>📋 {e.preguntas.length} preguntas</span>
                <span>📊 {completadas}/{total} respuestas</span>
              </div>

              {total > 0 && (
                <div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: total > 0 ? `${(completadas/total)*100}%` : '0%' }} />
                  </div>
                </div>
              )}

              <div style={{ fontSize: 12, color: '#9ca3af' }}>
                Creada {formatDate(e.createdAt)} · {e.creador.name}
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <Link href={`/encuestas/${e.id}`} className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Resultados</Link>
                <button
                  onClick={() => navigator.clipboard.writeText(`${window.location.origin}/encuesta/responder/${e.id}`)}
                  className="btn btn-ghost btn-sm"
                  title="Copiar link"
                >
                  🔗 Link
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
