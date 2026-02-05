import ShoppingItem from "./ShoppingItem"

function ShoppingList({ items }) {
    return (
        <>
            <h3 style={{textAlign: "center"}}>{items.length} produkter</h3>
            <ul>
                {items.map((item, index) => <ShoppingItem key={index} item={item} />).reverse()}
            </ul>
        </>
    )
}

export default ShoppingList