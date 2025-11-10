import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'

export async function GET() {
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

    // Get licensee's leads and customers
    const [leads, customers] = await Promise.all([
      prisma.lead.findMany({
        where: { licenseeId: licensee.id },
      }),
      prisma.customer.findMany({
        where: { licenseeId: licensee.id },
      }),
    ])

    // Calculate metrics
    const totalLeads = leads.length
    const totalCustomers = customers.length
    const conversionRate = totalLeads > 0 
      ? (totalCustomers / totalLeads) * 100 
      : 0
    
    const totalRevenue = customers.reduce((sum: number, customer: any) => {
      return sum + (customer.revenue ? Number(customer.revenue) : 0)
    }, 0)
    
    const averagePackageValue = totalCustomers > 0
      ? totalRevenue / totalCustomers
      : 0

    return NextResponse.json({
      data: {
        totalLeads,
        totalCustomers,
        conversionRate: Math.round(conversionRate * 100) / 100,
        totalRevenue: Number(totalRevenue),
        averagePackageValue: Math.round(averagePackageValue * 100) / 100,
      },
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to fetch metrics' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

