import React, { useEffect, useState } from 'react'
import { Navbar } from '../components/Navbar'
import { ItemTour } from '../components/ItemTour'
import { collection, getDocs } from 'firebase/firestore'

export const Home = ({db}) => {
  const [tours, setTours] = useState([])

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "tours"))
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        setTours(data)
      } catch (err) {
        console.error("Lỗi khi lấy dữ liệu Firestore:", err)
      }
    }

    fetchTours()
  }, [])

  return (
    <div>
      <Navbar/>
      <h1 className='px-20 py-3 text-xl font-bold'>Tour Du Lịch</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 px-20 py-3">
        {tours.length > 0 ? (
          tours.map(tour => <ItemTour key={tour.id} db={tour}/>)
        ) : (
          <p>Đang tải dữ liệu...</p>
        )}
      </div>
    </div>
  )
}