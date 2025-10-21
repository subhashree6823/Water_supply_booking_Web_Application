import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'

export default function OrderConfirmation() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const docRef = doc(db, 'orders', id)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          setOrder(docSnap.data())
        } else {
          console.log('No such document!')
        }
      } catch (error) {
        console.error('Error fetching order:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [id])

  if (loading) {
    return (
      <div style={{
        fontFamily: 'Times New Roman',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#e6f2ff'
      }}>
        <h2 style={{ color: '#0f6ab4' }}>Loading your order details...</h2>
      </div>
    )
  }

  if (!order) {
    return (
      <div style={{
        fontFamily: 'Times New Roman',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#e6f2ff'
      }}>
        <h2 style={{ color: 'red' }}>Order not found.</h2>
      </div>
    )
  }

  return (
    <div style={{
      fontFamily: 'Times New Roman',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#e6f2ff'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '500px',
        textAlign: 'center'
      }}>
        <img
          src="/PampaAyyappa.jpg"
          alt="Logo"
          style={{
            width: 70,
            height: 70,
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: 15
          }}
        />

        <h2 style={{
          color: '#0f6ab4',
          fontWeight: 'bold',
          fontSize: '28px',
          marginBottom: '15px'
        }}>
          Pampanadhi Water Supply
        </h2>

        <h3 style={{ color: 'green', marginBottom: '10px' }}>✅ Order Placed Successfully!</h3>

        <p><strong>Order ID:</strong> {id}</p>
        <hr style={{ margin: '15px 0' }} />

        <p><strong>Customer Name:</strong> {order.full_name}</p>
        <p><strong>Phone Number:</strong> {order.phone_number}</p>
        <p><strong>Water Type:</strong> {order.water_type}</p>
        <p><strong>Quantity:</strong> {order.quantity} Litres</p>
        <p><strong>Distance from Depot:</strong> {order.distance} km</p>
        <p><strong>Delivery Address:</strong> {order.address}</p>
        <p style={{ fontWeight: 'bold', color: '#0f6ab4' }}>Total Price: ₹{order.price}</p>

        <div style={{ marginTop: '20px' }}>
          <Link to="/">
            <button style={{
              backgroundColor: '#0f6ab4',
              color: 'white',
              padding: '10px 25px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '18px',
              fontFamily: 'Times New Roman'
            }}>
              Place Another Order
            </button>
          </Link>
        </div>

        <footer style={{ marginTop: '20px', color: '#555' }}>
          Pampanadhi Water Supply © - Coimbatore
        </footer>
      </div>
    </div>
  )
}
