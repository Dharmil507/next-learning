'use server'

export async function submitContact(formData) {
  const name = formData.get('name')
  const email = formData.get('email')
  const message = formData.get('message')

  // SERVER VALIDATION
  if (!name || name.length < 2) {
    return { error: 'Name must be at least 2 characters' }
  }

  if (!email || !email.includes('@')) {
    return { error: 'Invalid email address' }
  }

  if (!message || message.length < 10) {
    return { error: 'Message must be at least 10 characters' }
  }

  console.log('CONTACT FORM DATA:', {
    name,
    email,
    message,
  })

  return { success: true }
}
