import React from 'react'
import { Routes, Route } from 'react-router-dom'
import OrderForm from './components/OrderForm'
import OrderConfirmation from './components/OrderConfirmation'
import AdminDashboard from './components/AdminDashboard'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<OrderForm />} />
        <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </ErrorBoundary>
  )
}
