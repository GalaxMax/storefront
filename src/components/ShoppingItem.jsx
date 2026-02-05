import { useEffect } from "react"
import { useState } from "react"

function ShoppingItem({ item }) {
    const [purchased, setPurchased] = useState(false)

    useEffect(() => {
        setPurchased(item.isPurchased)
    }, []);

    const togglePurchased = () => {
        setPurchased(!purchased)
    }

  return (
    <li onClick={togglePurchased}>    
        <input onChange={togglePurchased} type="checkbox" checked={purchased} />
        <h4>{item.name}</h4>
        <p>Antall: {item.quantity}</p>
    </li>
  )
}

export default ShoppingItem