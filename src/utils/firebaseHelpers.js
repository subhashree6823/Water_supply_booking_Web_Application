import { db } from '../firebase'
import { collection, addDoc } from 'firebase/firestore'

const ORDERS_COLLECTION = 'orders'

export async function addOrder(order) {
  try {
    const col = collection(db, ORDERS_COLLECTION)
    const docRef = await addDoc(col, order)
    return docRef.id
  } catch (err) {
    console.error('Error adding document:', err)
    throw err
  }
}
