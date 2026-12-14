import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ChevronLeftIcon,
  CheckIcon,
  BackspaceIcon,
} from '../../components/AppIcons'
import { lookupAccount, sendMoney, MOCK_BALANCE } from '../../services/mockApi'
import '../../styles/transfer.css'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'back']

const TITLES = {
  account: 'Send to ETHLY User',
  amount: 'Enter Amount',
  pin: 'Confirm Transfer',
}

const STEP_INDEX = { account: 0, amount: 1, pin: 2 }

function formatNaira(value) {
  return (
    '₦' + Number(value).toLocaleString('en-NG', { minimumFractionDigits: 2 })
  )
}

function RecipientCard({ recipient }) {
  return (
    <div className="tf-recipient">
      <span className="tf-recipient-avatar">{recipient.name.charAt(0)}</span>

      <div className="tf-recipient-info">
        <strong>{recipient.name}</strong>
        <span>ETHLY • {recipient.accountNumber}</span>
      </div>

      <span className="tf-recipient-check">
        <CheckIcon size={14} strokeWidth={3.2} />
      </span>
    </div>
  )
}

function Transfer() {
  const navigate = useNavigate()
  const { state } = useLocation()

  // If you tapped a "Recent" contact, we already know the recipient
  const preset = state?.recipient ?? null

  const [step, setStep] = useState(preset ? 'amount' : 'account')
  const [accountNumber, setAccountNumber] = useState('')
  const [recipient, setRecipient] = useState(preset)
  const [lookupStatus, setLookupStatus] = useState('idle') // idle | loading | found | error
  const [amount, setAmount] = useState('')
  const [pin, setPin] = useState('')
  const [sending, setSending] = useState(false)
  const latestNumber = useRef('')

  const amountNumber = Number(amount)
  const overBalance = amountNumber > MOCK_BALANCE
  const amountValid = amountNumber > 0 && !overBalance

  async function handleAccountChange(e) {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10)
    latestNumber.current = digits
    setAccountNumber(digits)
    setRecipient(null)

    if (digits.length < 10) {
      setLookupStatus('idle')
      return
    }

    setLookupStatus('loading')

    try {
      const person = await lookupAccount(digits)
      // ignore old answers if the user already changed the number
      if (latestNumber.current !== digits) return
      setRecipient(person)
      setLookupStatus('found')
    } catch {
      if (latestNumber.current !== digits) return
      setLookupStatus('error')
    }
  }

  function handleAmountChange(e) {
    const cleaned = e.target.value.replace(/[^\d.]/g, '')
    if (cleaned.split('.').length > 2) return // only one dot
    if (/\.\d{3,}/.test(cleaned)) return // max 2 decimals
    setAmount(cleaned)
  }

  function pressKey(key) {
    if (key === 'back') {
      setPin((p) => p.slice(0, -1))
    } else {
      setPin((p) => (p.length < 4 ? p + key : p))
    }
  }

  function goBack() {
    if (step === 'pin') {
      setPin('')
      setStep('amount')
    } else if (step === 'amount' && !preset) {
      setStep('account')
    } else {
      navigate('/app/send')
    }
  }

  async function handleConfirm() {
    setSending(true)

    const result = await sendMoney({
      accountNumber: recipient.accountNumber,
      amount: amountNumber,
    })

    navigate('/app/send/success', {
      state: {
        name: recipient.name,
        amount: amountNumber,
        reference: result.reference,
        date: result.date,
      },
    })
  }

  return (
    <div className="tf">
      <header className="tf-header">
        <button className="tf-back" onClick={goBack} aria-label="Back">
          <ChevronLeftIcon size={22} />
        </button>
        <h1>{TITLES[step]}</h1>
        <span />
      </header>

      <div className="tf-steps">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`tf-step ${i <= STEP_INDEX[step] ? 'tf-step-on' : ''}`}
          />
        ))}
      </div>

      {/* STEP 1: ACCOUNT NUMBER */}
      {step === 'account' && (
        <>
          <div className="tf-body">
            <label className="tf-label" htmlFor="acct">
              Account number
            </label>
            <input
              id="acct"
              className="tf-input"
              type="text"
              inputMode="numeric"
              placeholder="0123456789"
              value={accountNumber}
              onChange={handleAccountChange}
              autoFocus
            />

            <div className="tf-status">
              {lookupStatus === 'loading' && (
                <p className="tf-muted">Verifying account…</p>
              )}

              {lookupStatus === 'error' && (
                <p className="tf-error">
                  Account not found. Check the number and try again.
                </p>
              )}

              {lookupStatus === 'found' && recipient && (
                <RecipientCard recipient={recipient} />
              )}
            </div>

            <p className="tf-hint">
              Demo: any 10 digits finds a person. 0000000000 shows the "not
              found" case.
            </p>
          </div>

          <div className="tf-footer">
            <button
              className="tf-btn"
              disabled={lookupStatus !== 'found'}
              onClick={() => setStep('amount')}
            >
              Continue
            </button>
          </div>
        </>
      )}

      {/* STEP 2: AMOUNT */}
      {step === 'amount' && recipient && (
        <>
          <div className="tf-body">
            <RecipientCard recipient={recipient} />

            <label className="tf-label tf-label-spaced" htmlFor="amt">
              Amount
            </label>

            <div className="tf-amount-wrap">
              <span>₦</span>
              <input
                id="amt"
                className="tf-amount-input"
                type="text"
                inputMode="decimal"
                placeholder="0.00"
                value={amount}
                onChange={handleAmountChange}
                autoFocus
              />
            </div>

            <p className="tf-muted">
              Available balance: {formatNaira(MOCK_BALANCE)}
            </p>

            {overBalance && (
              <p className="tf-error">Amount is more than your balance.</p>
            )}
          </div>

          <div className="tf-footer">
            <button
              className="tf-btn"
              disabled={!amountValid}
              onClick={() => setStep('pin')}
            >
              Continue
            </button>
          </div>
        </>
      )}

      {/* STEP 3: PIN */}
      {step === 'pin' && recipient && (
        <>
          <div className="tf-body tf-body-center">
            <p className="tf-pin-sub">
              Sending <strong>{formatNaira(amountNumber)}</strong> to{' '}
              <strong>{recipient.name}</strong>
            </p>

            <div className="tf-pin-dots">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`tf-dot ${i < pin.length ? 'tf-dot-on' : ''}`}
                />
              ))}
            </div>

            <p className="tf-muted">Enter your 4-digit PIN</p>
          </div>

          <div className="tf-keypad">
            {KEYS.map((k, i) =>
              k === '' ? (
                <span key={i} />
              ) : (
                <button key={i} className="tf-key" onClick={() => pressKey(k)}>
                  {k === 'back' ? <BackspaceIcon size={22} /> : k}
                </button>
              )
            )}
          </div>

          <div className="tf-footer">
            <button
              className="tf-btn"
              disabled={pin.length !== 4 || sending}
              onClick={handleConfirm}
            >
              {sending ? 'Sending…' : 'OK'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Transfer