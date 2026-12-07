 
// Strips spaces and dashes so "+254 712 345 678" is treated like "+254712345678". 
export function normalizePhone(input) {
  return String(input ?? '').replace(/[\s-]/g, '')
}

// Returns an error message, or null when the number is valid. 
export function validatePhoneNumber(input) {
  const phone = normalizePhone(input)

  if (!phone) return 'Enter your phone number.'
  if (!phone.startsWith('+')) return 'Start with the country code, for example +254.'
  return null
}