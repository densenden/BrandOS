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

    // Get query parameters (same as customer list)
    const searchParams = request.nextUrl.searchParams
    const month = searchParams.get('month')
    const status = searchParams.get('status')
    const search = searchParams.get('search')

    // Build where clause (same as customer list)
    const where: any = {
      licenseeId: licensee.id,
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

    // Get all customers (no pagination for export)
    const customers = await prisma.customer.findMany({
      where,
      orderBy: {
        assignedAt: 'desc',
      },
    })

    // Calculate metrics
    const totalLeads = await prisma.lead.count({
      where: { licenseeId: licensee.id },
    })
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

    // Convert to CSV format
    const csvHeader = 'Name,Company,Email,Phone,Status,Revenue,Assigned Date\n'
    const csvRows = customers.map((customer: any) => {
      const name = `"${customer.name}"`
      const company = customer.company ? `"${customer.company}"` : ''
      const email = customer.email ? `"${customer.email}"` : ''
      const phone = customer.phone ? `"${customer.phone}"` : ''
      const status = `"${customer.status}"`
      const revenue = customer.revenue ? Number(customer.revenue).toFixed(2) : ''
      const assignedAt = customer.assignedAt 
        ? customer.assignedAt.toISOString().split('T')[0]
        : ''
      return `${name},${company},${email},${phone},${status},${revenue},${assignedAt}`
    }).join('\n')

    const csvMetrics = `\n\nMetrics\nTotal Leads,${totalLeads}\nTotal Customers,${totalCustomers}\nConversion Rate,${conversionRate.toFixed(2)}%\nTotal Revenue,${totalRevenue.toFixed(2)}\nAverage Package Value,${averagePackageValue.toFixed(2)}`
    
    const csv = csvHeader + csvRows + csvMetrics

    // Return CSV file
    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="customers-export-${new Date().toISOString().split('T')[0]}.csv"`,
      },
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: { message: error.message || 'Failed to export customers' } },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    )
  }
}

