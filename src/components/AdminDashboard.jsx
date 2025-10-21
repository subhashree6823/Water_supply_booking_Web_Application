import React, { useEffect, useState } from 'react'
import { db } from '../firebase'
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore'

export default function AdminDashboard() {
  const [orders, setOrders] = useState([])

  const fetchOrders = async () => {
    const querySnapshot = await getDocs(collection(db, 'orders'))
    setOrders(querySnapshot.docs.map(d => ({ id: d.id, ...d.data() })))
  }

  useEffect(() => { fetchOrders() }, [])

  const markDelivered = async (id) => {
    await updateDoc(doc(db, 'orders', id), { delivered: true })
    fetchOrders()
  }

  return (
    <div className="page-container">
      <div className="card" style={{ maxWidth: '800px' }}>
        <h2 style={{ textAlign: 'center', color: '#0f6ab4' }}>Admin Dashboard</h2>
        {orders.length === 0 && <p style={{ textAlign: 'center' }}>No orders yet.</p>}
        {orders.map(order => (
          <div key={order.id} style={{
            border: '1px solid #0f6ab4',
            padding: 15,
            margin: '10px 0',
            borderRadius: 8,
            backgroundColor: '#f0f8ff'
          }}>
            <p><strong>Customer:</strong> {order.full_name}</p>
            <p><strong>Water Type:</strong> {order.water_type}</p>
            <p><strong>Quantity:</strong> {order.quantity}</p>
            <p><strong>Distance:</strong> {order.distance} km</p>
            <p><strong>Location:</strong> {order.address}</p>
            <p><strong>Status:</strong> {order.delivered ? 'Delivered ✅' : 'Pending ⏳'}</p>
            {!order.delivered && <button onClick={() => markDelivered(order.id)}>Mark as Delivered</button>}
          </div>
        ))}
        <footer style={{ textAlign: 'center', marginTop: 15, color: '#0f6ab4' }}>
          Pampanadhi Water Supply © - Coimbatore
        </footer>
      </div>
    </div>
  )
}
