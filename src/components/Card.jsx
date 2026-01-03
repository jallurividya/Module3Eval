import React from 'react'
import { useNavigate } from 'react-router-dom'

const Card = ({data}) => {
    const navigate = useNavigate()

  return (
    <div>
        <h2>Restaurants</h2>
        <div>
            <h4>{data.restaurantName}</h4>
            <p>{data.address}</p>
            <p>{data.type}</p>
            <p>Parking: {data.parkingLot ? "yes" : "no"}</p>
            <button>Delete</button>
            <button>Update</button>
        </div>
    </div>
  )
}

export default Card