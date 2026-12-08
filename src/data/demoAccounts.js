export function createDemoAccounts() {
  const accounts = new Map()

  return function submitAccount(page, values, onSignIn) {
    const email = (values.email ?? '').trim()
    const accountKey = email.toLowerCase()
    const { password = '', confirm, currentPassword } = values
    const account = accounts.get(accountKey)
    const noAccount = 'No account found for this email. Create an account first.'

    if (page === 'login') {
      if (!account) return noAccount
      if (account.password !== password) return 'Incorrect password. Try again.'
      onSignIn?.({ email: account.email, username: account.username })
      return ''
    }

    if (page === 'register') {
      if (account) return 'An account already exists for this email. Sign in instead.'
      if (!values.username?.trim()) return 'Enter a username.'
    } else {
      if (!account) return noAccount
      if (page === 'password' && account.password !== currentPassword) return 'Incorrect current password.'
    }

    if (password.length < 8) return 'Use at least eight characters for your password.'
    if (password !== confirm) return 'Passwords must match.'

    accounts.set(accountKey, account
      ? { ...account, password }
      : { email, username: values.username.trim(), password })
    return ''
  }
}
