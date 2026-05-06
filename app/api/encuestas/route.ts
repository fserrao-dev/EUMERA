import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const encuestas = await db.encuesta.findMany({
    orderBy: { createdAt: 'desc' },
    include: { preguntas: true, respuestas: { include: { items: true } }, creador: true },
  })
  return NextResponse.json(encuestas)
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const user = session.user as any
  const body = await req.json()
  const { titulo, descripcion, preguntas } = body

  const encuesta = await db.encuesta.create({
    data: {
      titulo,
      descripcion,
      userId: user.id,
      preguntas: {
        create: preguntas.map((p: any, i: number) => ({
          orden: i,
          texto: p.texto,
          tipo: p.tipo,
          opciones: p.opciones || [],
        })),
      },
    },
    include: { preguntas: true },
  })
  return NextResponse.json(encuesta, { status: 201 })
}
