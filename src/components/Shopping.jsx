import { useState } from "react"
import AddForm from "./AddForm"
import ShoppingList from "./ShoppingList"

function Shopping() {
    const [items, setItems] = useState([
        { name: "Brød", quantity: 1, isPurchased: true },
        { name: "Melk", quantity: 1, isPurchased: false },
        { name: "Egg", quantity: 1, isPurchased: false }
    ])

    const addItem = (name, quantity) => {
        const newItem = {
            name,
            quantity: parseInt(quantity),
            isPurchased: false
        }
        setItems([...items, newItem])
    }

    return (
        <>
            <h2>Handleliste</h2>
            <AddForm onAddItem={addItem} />
            <ShoppingList items={items} />
        </>
    )
}

export default Shopping
