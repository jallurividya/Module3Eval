import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { getRestaurants } from '../Storage'
import Card from '../components/Card'

const Admin = () => {
    const [data, setData] = useState([])
    const load = () => setData(getRestaurants())
    useEffect(load,[])
  return (
    <div style={{display:'flex', flexDirection:"row", gap:"10px"}}>
        <Sidebar refresh={load}/>
        <Card data={data} refresh={load}/>
    </div>
  )
}

export default Admin