import './TransactionTable.css'

function TransactionTable({ transactions, onAddClick }) {
  return (
    <section className="transaction-section">
      <div className="transaction-toolbar" dir="rtl">
        <h2 className="transaction-heading">تراکنش‌ها</h2>

        <button
          type="button"
          className="btn-add-transaction"
          onClick={onAddClick}
        >
          <span className="add-transaction-icon" aria-hidden="true"/>
          افزودن تراکنش
        </button>
      </div>

      <table className="transaction-table">
        <thead>
          <tr>
            <th scope="col">تاریخ</th>
            <th scope="col">درآمد (تومان)</th>
            <th scope="col">هزینه (تومان)</th>
            <th scope="col">شرح</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{transaction.date}</td>

              <td className="transaction-amount transaction-amount--income">
                {transaction.type === 'income'
                  ? `+${transaction.amount.toLocaleString('fa-IR')}`
                  : ''}
              </td>

              <td className="transaction-amount transaction-amount--expense">
                {transaction.type === 'expense'
                  ? `−${transaction.amount.toLocaleString('fa-IR')}`
                  : ''}
              </td>

              <td>{transaction.title}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="transaction-mobile-list">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="transaction-card">
            <div className="transaction-card__info">
              <span className="transaction-card__date">{transaction.date}</span>
              <span className="transaction-card__title">
                {transaction.title}
              </span>
            </div>

            <div className="transaction-card__amount-wrapper">
              <span className="transaction-card__currency">تومان</span>
              <span
                className={`transaction-amount ${
                  transaction.type === 'income'
                    ? 'transaction-amount--income'
                    : 'transaction-amount--expense'
                }`}
              >
                {transaction.type === 'income'
                  ? `+${transaction.amount.toLocaleString('fa-IR')}`
                  : `−${transaction.amount.toLocaleString('fa-IR')}`}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TransactionTable
