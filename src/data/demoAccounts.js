export function createDemoAccounts() {
  const accounts = new Map()

  return function submitAccount(page, values) {
    const email = (values.email ?? '').trim().toLowerCase()
    const { password = '', confirm, currentPassword } = values
    const account = accounts.get(email)
    const noAccount = 'No account found for this email. Create an account first.'

    if (page === 'login') {
      if (!account) return noAccount
      return account.password === password ? '' : 'Incorrect password. Try again.'
    }

    if (page === 'register') {
      if (account) return 'An account already exists for this email. Sign in instead.'
      if (!values.username?.trim()) return 'Enter a username.'
    } else {
      if (!account) return noAccount
      if (account.password !== currentPassword) return 'Incorrect current password.'
    }

    if (password.length < 8) return 'Use at least eight characters for the sample password.'
    if (password !== confirm) return 'Passwords must match.'

    accounts.set(email, { password })
    return ''
  }
}
