import TransactionTable from './components/TransactionTable.jsx'
import './App.css'

function App() {
  return (
    <main className="app-container">
      <span className="app-header__title">لیست تراکنش‌ها</span>
      <div className="app-page">
        <div className="app-content">
          <div className="app-header"></div>

          <TransactionTable />
        </div>
      </div>
    </main>
  )
}

export default App
