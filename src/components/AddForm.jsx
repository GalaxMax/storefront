function AddForm({ onAddItem }) {
    const onSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const name = formData.get('item')
        const quantity = formData.get('quantity')
        
        if (name && quantity) {
            onAddItem(name, quantity)
            e.target.reset()
        }
    }
  return (
    <form onSubmit={onSubmit}>
        <label htmlFor="item">Legg til vare</label>
        <input id="item" name="item" type="text" placeholder="Sko.." />
        <label htmlFor="quantity">Antall varer</label>
        <input id="quantity" name="quantity" type="number" placeholder="0" />
        <button type="submit">Legg til</button>
    </form>
  )
}

export default AddForm