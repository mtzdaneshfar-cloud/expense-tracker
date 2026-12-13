import { useEffect, useState } from 'react'
import TransactionTable from './components/TransactionTable.jsx'
import TransactionModal from './components/TransactionModal.jsx'
import mockTransactions from './data/mockTransactions.js'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedText = localStorage.getItem('transactions')

    if (savedText === null) {
      return mockTransactions
    }

    return JSON.parse(savedText)
  })
  const [isModalOpen, setIsModalOpen] = useState(false)
  useEffect(() => {
    const savedText = JSON.stringify(transactions)
    localStorage.setItem('transactions', savedText)
  }, [transactions])
  const handleAddTransaction = (newTransaction) => {
    setTransactions((prevTransactions) => [newTransaction, ...prevTransactions])
    setIsModalOpen(false)
  }

  return (
    <main className="app-container">
      <span className="app-header__title">لیست تراکنش‌ها</span>
      <div className="app-page">
        <div className="app-content">
          <div className="app-header">
            <button
              type="button"
              className="btn-add-transaction"
              onClick={() => setIsModalOpen(true)}
            >
              افزودن تراکنش
            </button>
          </div>

          <TransactionTable transactions={transactions} />
        </div>
      </div>

      {isModalOpen && (
        <TransactionModal
          onClose={() => setIsModalOpen(false)}
          onAddTransaction={handleAddTransaction}
        />
      )}
    </main>
  )
}

export default App
