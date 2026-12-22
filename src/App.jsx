import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import TransactionTable from './components/TransactionTable.jsx'
import TransactionModal from './components/TransactionModal.jsx'
import mockTransactions from './data/mockTransactions.js'
import Layout from './components/Layout.jsx'
import notFoundImage from './assets/rafiki.png'
import './App.css'

function ExpensesPage() {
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
      
      <div className="app-page">
        <div className="app-content">
          <TransactionTable
            transactions={transactions}
            onAddClick={() => setIsModalOpen(true)}
          />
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
function NotFoundPage() {
  return (
    <main className="not-found-page" dir="rtl">
      <div className="not-found-card">
        <img src={notFoundImage} alt="" />
        <h1>صفحه مورد نظر پیدا نشد!</h1>
      </div>
    </main>
  )
}
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route
          path="dashboard"
          element={
            <div className="dashboard-card" dir="rtl">
              <h1>داشبورد</h1>
            </div>
          }
        />
        <Route path="expenses" element={<ExpensesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
