import React, { useState } from 'react'
import { getRestaurants, saveRestaurants } from '../Storage'

const Sidebar = ({ refresh }) => {
    const [formData, setFormData] = useState({
        restaurantName:"",
        address:"",
        type:"Rajasthani",
        parkingLot:"true",
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({...formData, [name]:value})
    }

    const handleAddData = ()=>{
        const existing = getRestaurants();
        const newRestraunt = {
            restrauntId: Date.now(),
            restaurantName: formData.restaurantName,
            address:formData.address,
            type: formData.type,
            parkingLot: formData.parkingLot === "true"
        }
        saveRestaurants([...data,newRestraunt]);
        refresh();
    }
  return (
    <div>
        <form onSubmit={handleAddData} style={{display:'flex', flexDirection:"column", gap:"10px", width:'300px'}}>
            <input type="text" name='restaurantName' placeholder='Restaurant Name' value={formData.restaurantName} onChange={handleChange} />
            <input type="text" name='address' placeholder='Address' value={formData.address} onChange={handleChange} />
            <select name="type" value={formData.type} onChange={handleChange}>
                <option>Rajasthani</option>
                <option>Gujarati</option>
                <option>Mughlai</option>
                <option>Jain</option>
                <option>Thai</option>
                <option>North Indian</option>
                <option>South Indian</option>
            </select>
            <select name="parkingLot" value={formData.parkingLot} onChange={handleChange}>
                <option value="true">Parking Available</option>
                <option value="false">No Parking</option>
            </select>
            <button type='submit'>Add</button>
        </form>
        

    </div>
  )
}

export default Sidebar