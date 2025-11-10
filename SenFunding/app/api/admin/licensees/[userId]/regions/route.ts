import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    await requireAuth('Admin')
    const { userId } = await params
    
    const userRegions = await prisma.userRegion.findMany({
      where: { userId },
      include: {
        region: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    })

    return NextResponse.json({ data: userRegions })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to fetch licensee regions' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    await requireAuth('Admin')
    const { userId } = await params
    
    const body = await request.json()
    const { regionId } = body

    if (!regionId) {
      return NextResponse.json(
        { error: { message: 'Missing regionId' } },
        { status: 400 }
      )
    }

    // Check if user is a licensee
    const user = await prisma.user.findUnique({
      where: { id: userId },
    })

    if (!user || user.role !== 'Licensee') {
      return NextResponse.json(
        { error: { message: 'User is not a licensee' } },
        { status: 400 }
      )
    }

    // V1: Enforce one region per licensee
    const existingRegions = await prisma.userRegion.findMany({
      where: { userId },
    })

    if (existingRegions.length > 0) {
      // Remove existing region assignment
      await prisma.userRegion.deleteMany({
        where: { userId },
      })
    }

    // Create new assignment
    const userRegion = await prisma.userRegion.create({
      data: {
        userId,
        regionId,
      },
      include: {
        region: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json({ data: userRegion }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to assign region' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

