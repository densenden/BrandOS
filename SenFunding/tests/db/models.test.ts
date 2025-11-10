import { describe, it, expect } from 'vitest'
import { prisma } from '@/lib/prisma'

describe('Database Models', () => {
  it('should validate Region model structure', async () => {
    // Test that Region model exists and has required fields
    const region = await prisma.region.create({
      data: {
        name: 'Test Region',
        type: 'postal_code_range',
        definition: '60xxx-64xxx',
      },
    })

    expect(region).toHaveProperty('id')
    expect(region).toHaveProperty('name')
    expect(region).toHaveProperty('type')
    expect(region).toHaveProperty('definition')
    expect(region.name).toBe('Test Region')
    expect(region.type).toBe('postal_code_range')

    // Cleanup
    await prisma.region.delete({ where: { id: region.id } })
  })

  it('should validate User-Licensee role assignment', async () => {
    // Test that User can have Licensee role
    const user = await prisma.user.create({
      data: {
        email: 'test-licensee@example.com',
        name: 'Test Licensee',
        role: 'Licensee',
      },
    })

    expect(user.role).toBe('Licensee')

    // Cleanup
    await prisma.user.delete({ where: { id: user.id } })
  })

  it('should validate Customer-Licensee relationship', async () => {
    // Create licensee
    const licensee = await prisma.user.create({
      data: {
        email: 'licensee@example.com',
        role: 'Licensee',
      },
    })

    // Create customer assigned to licensee
    const customer = await prisma.customer.create({
      data: {
        name: 'Test Customer',
        company: 'Test Company',
        licenseeId: licensee.id,
        assignedAt: new Date(),
      },
    })

    expect(customer.licenseeId).toBe(licensee.id)

    // Cleanup
    await prisma.customer.delete({ where: { id: customer.id } })
    await prisma.user.delete({ where: { id: licensee.id } })
  })

  it('should validate Lead-Licensee relationship', async () => {
    // Create licensee
    const licensee = await prisma.user.create({
      data: {
        email: 'licensee2@example.com',
        role: 'Licensee',
      },
    })

    // Create lead assigned to licensee
    const lead = await prisma.lead.create({
      data: {
        name: 'Test Lead',
        company: 'Test Company',
        licenseeId: licensee.id,
      },
    })

    expect(lead.licenseeId).toBe(licensee.id)

    // Cleanup
    await prisma.lead.delete({ where: { id: lead.id } })
    await prisma.user.delete({ where: { id: licensee.id } })
  })

  it('should validate region assignment to licensee', async () => {
    // Create region
    const region = await prisma.region.create({
      data: {
        name: 'Test Region',
        type: 'city',
        definition: 'Frankfurt',
      },
    })

    // Create licensee
    const licensee = await prisma.user.create({
      data: {
        email: 'licensee3@example.com',
        role: 'Licensee',
      },
    })

    // Assign region to licensee
    const userRegion = await prisma.userRegion.create({
      data: {
        userId: licensee.id,
        regionId: region.id,
      },
    })

    expect(userRegion.userId).toBe(licensee.id)
    expect(userRegion.regionId).toBe(region.id)

    // Cleanup
    await prisma.userRegion.delete({ where: { id: userRegion.id } })
    await prisma.user.delete({ where: { id: licensee.id } })
    await prisma.region.delete({ where: { id: region.id } })
  })
})

