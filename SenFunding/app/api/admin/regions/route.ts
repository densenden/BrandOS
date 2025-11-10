import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'

export async function GET() {
  try {
    await requireAuth('Admin')
    
    const regions = await prisma.region.findMany({
      include: {
        userRegions: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ data: regions })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to fetch regions' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth('Admin')
    
    const body = await request.json()
    const { name, type, definition } = body

    if (!name || !type || !definition) {
      return NextResponse.json(
        { error: { message: 'Missing required fields' } },
        { status: 400 }
      )
    }

    const region = await prisma.region.create({
      data: {
        name,
        type,
        definition,
      },
    })

    return NextResponse.json({ data: region }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to create region' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

