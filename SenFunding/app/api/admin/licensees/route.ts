import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'

export async function GET() {
  try {
    await requireAuth('Admin')

    const licensees = await prisma.user.findMany({
      where: {
        role: 'Licensee',
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        userRegions: {
          include: {
            region: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ data: licensees })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to fetch licensees' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}
