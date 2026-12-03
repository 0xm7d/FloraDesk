const template = document.getElementById('plant-card-template')
const container = document.getElementById('plants-container')
const dialog = document.getElementById('plant-dialog')
export function renderplants(plants){
    // console.log(plants)
    container.innerHTML = ""
    document.getElementById('results-count').textContent = plants.length
    const empty_state = document.getElementById('empty-state')
    if(plants.length <= 0){
        empty_state.classList.remove('hidden')
    }
    else
        empty_state.classList.add('hidden')
    for(const plant of plants){
        const card = template.content.cloneNode(true)
        const editBtn = card.querySelector('.edit-btn')
        const deleteBtn = card.querySelector('.delete-btn')
            card.querySelector('[data-field="name"]').textContent = plant.name
            card.querySelector('[data-field="scientific-name"]').textContent = plant.scientificName
            card.querySelector('[data-field="category"]').textContent = plant.category
            card.querySelector('[data-field="quantity"]').textContent = plant.quantity
            card.querySelector('[data-field="price"]').textContent = plant.price
            card.querySelector('[data-field="exposure"]').textContent = plant.exposition
            card.querySelector('[data-field="image"]').src = plant.image
            const critic = card.querySelector('[data-field="critical-stock"]')
            if(plant.quantity <= 5)
                critic.classList.remove('hidden')
            deleteBtn.dataset.id = plant.id
            editBtn.dataset.id = plant.id
            container.appendChild(card)
       }
       
}
