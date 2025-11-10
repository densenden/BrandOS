import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth('Admin')
    const { id } = await params
    
    const region = await prisma.region.findUnique({
      where: { id },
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
    })

    if (!region) {
      return NextResponse.json(
        { error: { message: 'Region not found' } },
        { status: 404 }
      )
    }

    return NextResponse.json({ data: region })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to fetch region' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth('Admin')
    const { id } = await params
    
    const body = await request.json()
    const { name, type, definition } = body

    const region = await prisma.region.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(type && { type }),
        ...(definition && { definition }),
      },
    })

    return NextResponse.json({ data: region })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to update region' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth('Admin')
    const { id } = await params
    
    await prisma.region.delete({
      where: { id },
    })

    return NextResponse.json({ data: { success: true } }, { status: 204 })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to delete region' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

