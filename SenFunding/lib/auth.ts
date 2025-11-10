import { createClient } from '@/lib/supabase/server'

type UserRole = 'Admin' | 'TeamUser' | 'Licensee' | 'Viewer'

export async function getCurrentUser() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function requireAuth(requiredRole?: UserRole) {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized')
  }
  
  if (requiredRole) {
    // In a real implementation, you'd check the user's role from the database
    // For now, we'll assume role is stored in user metadata
    const userRole = user.user_metadata?.role as UserRole
    if (userRole !== requiredRole && userRole !== 'Admin') {
      throw new Error('Forbidden')
    }
  }
  
  return user
}

