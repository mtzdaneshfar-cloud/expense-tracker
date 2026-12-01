import { useState } from 'react'
import './TransactionModal.css'

function TransactionModal({ onClose, onAddTransaction }) {
  const [type, setType] = useState('expense')
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // اعتبارسنجی ساده برای جلوگیری از ثبت فرم خالی
    if (!title.trim() || !amount || !date.trim()) {
      return
    }

    const newTransaction = {
      id: Date.now(),
      title: title.trim(),
      category: type === 'income' ? 'درآمد' : 'هزینه',
      amount: Number(amount),
      date: date.trim(),
      type: type,
    }

    onAddTransaction(newTransaction)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">افزودن تراکنش جدید</h3>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="بستن"
          >
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {/* نوع تراکنش: هزینه یا درآمد */}
          <div className="form-group">
            <label className="form-label">نوع تراکنش</label>
            <div className="type-toggle-group">
              <label className="type-toggle-option">
                <input
                  type="radio"
                  name="transactionType"
                  value="expense"
                  checked={type === 'expense'}
                  onChange={(e) => setType(e.target.value)}
                />
                <span>هزینه</span>
              </label>
              <label className="type-toggle-option">
                <input
                  type="radio"
                  name="transactionType"
                  value="income"
                  checked={type === 'income'}
                  onChange={(e) => setType(e.target.value)}
                />
                <span>درآمد</span>
              </label>
            </div>
          </div>

          {/* عنوان تراکنش */}
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              عنوان تراکنش
            </label>
            <input
              id="title"
              type="text"
              className="form-input"
              placeholder="مثلاً: خرید سوپرمارکت"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* مبلغ */}
          <div className="form-group">
            <label htmlFor="amount" className="form-label">
              مبلغ (تومان)
            </label>
            <input
              id="amount"
              type="number"
              className="form-input"
              placeholder="مثلاً: ۵۰۰۰۰۰"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              required
            />
          </div>

          {/* تاریخ */}
          <div className="form-group">
            <label htmlFor="date" className="form-label">
              تاریخ
            </label>
            <input
              id="date"
              type="text"
              className="form-input"
              placeholder="مثلاً: ۱۴۰۴/۰۷/۰۱"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          {/* دکمه‌های اقدام */}
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              انصراف
            </button>
            <button type="submit" className="btn-submit">
              ثبت تراکنش
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TransactionModal