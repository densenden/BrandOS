import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth('Licensee')
    
    // Get licensee's user ID from database
    const licensee = await prisma.user.findFirst({
      where: {
        email: user.email,
        role: 'Licensee',
      },
    })

    if (!licensee) {
      return NextResponse.json(
        { error: { message: 'Licensee not found' } },
        { status: 404 }
      )
    }

    // Get query parameters
    const searchParams = request.nextUrl.searchParams
    const month = searchParams.get('month')
    const status = searchParams.get('status')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const skip = (page - 1) * limit

    // Build where clause
    const where: any = {
      licenseeId: licensee.id, // Strict data isolation
    }

    if (status) {
      where.status = status
    }

    if (month) {
      const [year, monthNum] = month.split('-')
      const startDate = new Date(parseInt(year), parseInt(monthNum) - 1, 1)
      const endDate = new Date(parseInt(year), parseInt(monthNum), 0)
      where.assignedAt = {
        gte: startDate,
        lte: endDate,
      }
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ]
    }

    // Get customers with pagination
    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          assignedAt: 'desc',
        },
      }),
      prisma.customer.count({ where }),
    ])

    return NextResponse.json({
      data: customers,
      meta: {
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to fetch customers' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

