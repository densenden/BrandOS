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

    // Get all leads assigned to this licensee
    const leads = await prisma.lead.findMany({
      where: {
        licenseeId: licensee.id,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ data: leads })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to fetch leads' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

export async function POST(request: NextRequest) {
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

    const body = await request.json()
    const { name, company, email, phone, notes } = body

    if (!name) {
      return NextResponse.json(
        { error: { message: 'Name is required' } },
        { status: 400 }
      )
    }

    // Create lead and assign to licensee
    const lead = await prisma.lead.create({
      data: {
        name,
        company,
        email,
        phone,
        notes,
        licenseeId: licensee.id,
        status: 'new',
      },
    })

    return NextResponse.json({ data: lead }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to create lead' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}
