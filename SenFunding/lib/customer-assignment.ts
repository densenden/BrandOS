import { prisma } from '@/lib/prisma'

type RegionType = 'postal_code_range' | 'city' | 'state'

export async function assignCustomerToLicensee(
  customerId: string,
  postalCode?: string | null,
  city?: string | null
) {
  // Get customer
  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
  })

  if (!customer) {
    throw new Error('Customer not found')
  }

  // If customer already has a licensee, don't reassign
  if (customer.licenseeId) {
    return customer
  }

  // Find matching region based on postal code or city
  const regions = await prisma.region.findMany({
    include: {
      userRegions: {
        include: {
          user: true,
        },
      },
    },
  })

  for (const region of regions) {
    let matches = false

    switch (region.type as RegionType) {
      case 'postal_code_range':
        if (postalCode) {
          // Simple matching for postal code ranges like "60xxx-64xxx"
          const range = region.definition.split('-')
          if (range.length === 2) {
            const start = range[0].replace('xxx', '000')
            const end = range[1].replace('xxx', '999')
            const code = postalCode.substring(0, 2)
            if (code >= start.substring(0, 2) && code <= end.substring(0, 2)) {
              matches = true
            }
          }
        }
        break
      case 'city':
        if (city && region.definition.toLowerCase() === city.toLowerCase()) {
          matches = true
        }
        break
      case 'state':
        // For state matching, you'd need to map city to state
        // This is simplified
        if (city && region.definition.toLowerCase().includes(city.toLowerCase())) {
          matches = true
        }
        break
    }

    if (matches && region.userRegions.length > 0) {
      const licensee = region.userRegions[0].user
      if (licensee.role === 'Licensee') {
        // Assign customer to licensee
        return await prisma.customer.update({
          where: { id: customerId },
          data: {
            licenseeId: licensee.id,
            assignedAt: new Date(),
          },
        })
      }
    }
  }

  return customer
}

