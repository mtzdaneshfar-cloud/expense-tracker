import { NavLink, Outlet } from 'react-router-dom'
import logo from '../assets/logo.png'
import './Layout.css'
export default function Layout() {
  return (
    <>
      <header className="site-header" dir="rtl">
        <span className="site-brand">
          <img src={logo} alt="" />
          جیب‌تو
        </span>
        <nav className="site-nav" aria-label="منوی اصلی">
          <NavLink to="/dashboard" end>
            داشبورد
          </NavLink>
          <NavLink to="/expenses" end>
            لیست هزینه‌ها
          </NavLink>
        </nav>
      </header>

      <Outlet />
    </>
  )
}
