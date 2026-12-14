// Pretend backend. Later, replace the inside of these functions
// with real fetch() calls to your server. The screens won't change.

export const MOCK_BALANCE = 245680.5

const people = [
  { name: 'Godwin Ade' },
  { name: 'Tolu Daniel' },
  { name: 'Jennifer Adeyemi' },
  { name: 'Mide Okafor' },
  { name: 'Chioma Eze' },
]

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function lookupAccount(accountNumber) {
  await wait(900) // pretend the network is slow

  // Demo: all zeros shows the "not found" case
  if (/^0+$/.test(accountNumber)) {
    throw new Error('Account not found')
  }

  // Same number always gives the same person, so it feels real
  const sum = accountNumber
    .split('')
    .reduce((total, digit) => total + Number(digit), 0)

  return { ...people[sum % people.length], accountNumber }
}

export async function sendMoney({ accountNumber, amount }) {
  await wait(1200)

  // The real backend will also check the PIN, deduct your balance,
  // and credit the other user.
  return {
    accountNumber,
    amount,
    reference: 'ETHLY' + Date.now().toString().slice(-10),
    date: new Date().toISOString(),
  }
}