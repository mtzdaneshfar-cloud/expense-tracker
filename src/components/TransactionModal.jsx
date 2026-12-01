import './TransactionModal.css'

function TransactionModal({ onClose }) {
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

        <form className="modal-form">
          {/* نوع تراکنش: هزینه یا درآمد */}
          <div className="form-group">
            <label className="form-label">نوع تراکنش</label>
            <div className="type-toggle-group">
              <label className="type-toggle-option">
                <input
                  type="radio"
                  name="transactionType"
                  value="expense"
                  defaultChecked
                />
                <span>هزینه</span>
              </label>
              <label className="type-toggle-option">
                <input
                  type="radio"
                  name="transactionType"
                  value="income"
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