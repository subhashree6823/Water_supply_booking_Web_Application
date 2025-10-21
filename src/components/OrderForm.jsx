import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { collection, addDoc, Timestamp } from 'firebase/firestore'
import { db } from '../firebase'

export default function OrderForm() {
  const navigate = useNavigate()

  const [waterType, setWaterType] = useState('')
  const [quantity, setQuantity] = useState('')
  const [distanceKm, setDistanceKm] = useState(0)
  const [fullName, setFullName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [address, setAddress] = useState('')
  const [totalPrice, setTotalPrice] = useState(0)

  const waterPricing = {
    'Borewell Water': {
      '1000': 500,
      '2000': 600,
      '3000': 800,
      '6000': 1100,
      '12000': 2100
    },
    'RO/Drinking Water': {
      '1000': 700,
      '2000': 1000,
      '3000': 1300,
      '6000': 2200,
      '12000': 3100
    }
  }

  // Update total price dynamically
  useEffect(() => {
    if (waterType && quantity) {
      let price = waterPricing[waterType][quantity]
      const extraDistance = distanceKm > 5 ? (distanceKm - 5) * 50 : 0
      setTotalPrice(price + extraDistance)
    }
  }, [waterType, quantity, distanceKm])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!waterType || !quantity || distanceKm === '' || !fullName || !phoneNumber || !address) {
      alert('Please fill all fields.')
      return
    }
    if (distanceKm < 0) {
      alert('Distance cannot be negative.')
      return
    }
    try {
      const docRef = await addDoc(collection(db, 'orders'), {
        water_type: waterType,
        quantity,
        distance: distanceKm,
        full_name: fullName,
        phone_number: phoneNumber,
        address,
        price: totalPrice,
        createdAt: Timestamp.now(),
      })
      navigate(`/order-confirmation/${docRef.id}`)
    } catch (error) {
      alert('Failed to place order. Please try again.')
      console.error(error)
    }
  }

  return (
    <div className="page-container">
      <div className="card" style={{ fontFamily: 'Times New Roman', backgroundColor: '#e6f2ff' }}>
        {/* Logo */}
        <img
          src="/PampaAyyappa.jpg"
          alt="Logo"
          style={{
            display: 'block',
            margin: '0 auto 15px',
            width: 60,
            height: 60,
            borderRadius: '50%',
            objectFit: 'cover'
          }}
        />

        {/* Header */}
        <h2 style={{ textAlign: 'center', color: '#0f6ab4', fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>
          Pampanadhi Water Supply
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Water Type */}
          <label style={{ display: 'block', marginBottom: '10px' }}>
            Water Type:
            <select
              value={waterType}
              onChange={e => { setWaterType(e.target.value); setQuantity('') }}
              required
              style={{ marginLeft: '10px' }}
            >
              <option value="">Select Water Type</option>
              <option value="RO/Drinking Water">RO/Drinking Water</option>
              <option value="Borewell Water">Borewell Water</option>
            </select>
          </label>

          {/* Quantity */}
          <label style={{ display: 'block', marginBottom: '10px' }}>
            Quantity (Litres):
            <select
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              required
              disabled={!waterType}
              style={{ marginLeft: '10px' }}
            >
              <option value="">Select Quantity</option>
              <option value="1000">1000 L</option>
              <option value="2000">2000 L</option>
              <option value="3000">3000 L</option>
              <option value="6000">6000 L</option>
              <option value="12000">12000 L</option>
            </select>
          </label>

          {/* Distance */}
          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
            Distance from depot (km):
            <input
              type="number"
              min="0"
              value={distanceKm}
              onChange={e => setDistanceKm(Number(e.target.value))}
              style={{ marginLeft: '10px', width: '80px' }}
              required
            />
            <small style={{ marginLeft: '10px', color: '#888' }}>
              (If distance &gt; 5 km, ₹50 per km extra)
            </small>
          </label>

          {/* Full Name */}
          <label style={{ display: 'block', marginBottom: '10px' }}>
            Full Name:
            <input
              type="text"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              required
              style={{ marginLeft: '10px', width: '70%' }}
            />
          </label>

          {/* Phone Number */}
          <label style={{ display: 'block', marginBottom: '10px' }}>
            Phone Number:
            <input
              type="tel"
              value={phoneNumber}
              onChange={e => setPhoneNumber(e.target.value)}
              pattern="[0-9]{10}"
              title="Enter 10-digit phone number"
              required
              style={{ marginLeft: '10px', width: '70%' }}
            />
          </label>

          {/* Delivery Address */}
          <label style={{ display: 'block', marginBottom: '10px' }}>
            Delivery Address:
            <textarea
              value={address}
              onChange={e => setAddress(e.target.value)}
              required
              style={{ marginLeft: '10px', width: '70%', height: '60px' }}
            />
          </label>

          {/* Total Price */}
          <p style={{ textAlign: 'right', fontWeight: 'bold' }}>Total Price: ₹{totalPrice}</p>

          {/* Place Order */}
          <div style={{ textAlign: 'center', marginTop: '15px' }}>
            <button
              type="submit"
              style={{
                backgroundColor: '#0f6ab4',
                color: 'white',
                fontSize: '20px',
                padding: '12px 25px',
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
                fontFamily: 'Times New Roman',
                fontWeight: 'bold'
              }}
            >
              Place Order
            </button>
          </div>
        </form>

        <footer style={{ textAlign: 'center', marginTop: 15 }}>
          Pampanadhi Water Supply © - Coimbatore
        </footer>
      </div>
    </div>
  )
}
