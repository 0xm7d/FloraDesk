const total_reference = document.getElementById('total-references')
const totalStock = document.getElementById('total-stock')
const inventory_value = document.getElementById('inventory-value')

export function Updatekpis(plants){
    const totalRef = plants.filter(plant =>  plant.quantity > 0).length
        const totalSto = plants.reduce((acc , curr) => {
            return acc + curr.quantity
        },0)
        const totalInv = plants.reduce((acc , curr) => {
            return acc + (curr.quantity * curr.price)
        },0) 
    total_reference.textContent = totalRef
    totalStock.textContent = totalSto
    inventory_value.textContent = totalInv
}