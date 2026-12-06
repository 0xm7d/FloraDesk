import { validateName , validateQuantity , validatePrice , validateImage, validateCategory , validateExposure} from "./validation.js"
import { renderplants } from "./ui.js"
import { Updatekpis } from "./dashboard.js"
import { applyFilters } from "./filters.js"
import { savePlants } from "./storage.js"
const add_button = document.getElementById('add-plant-btn')
const container = document.getElementById('plants-container')
const dialog = document.getElementById('plant-dialog')
const cancel_button = document.getElementById('cancel-plant')
const close_btn = document.getElementById('close-dialog')
const form = document.getElementById('plant-form')
const name_error = document.getElementById('name-error')
const category_error = document.getElementById('category-error')
const exposure_error = document.getElementById('exposure-error')
const quantity_error = document.getElementById('quantity-error')
const price_error = document.getElementById('price-error')
const image_error = document.getElementById('image-error')
const deleteDialog = document.getElementById('delete-dialog')
const deletePlantName = document.getElementById('delete-plant-name')
const cancelDelete = document.getElementById('cancel-delete')
const confirmDelete = document.getElementById('confirm-delete')

function clearErrors() {
    const errors = form.querySelectorAll('[id$="-error"]')

    errors.forEach(error => {
        error.textContent = ""
    })
}
export function Crud(plants){
    let selectedPlant = null
    let plantToDelete  = null
    container.addEventListener('click',(e) => {
        if(e.target.classList.contains('edit-btn')){
            const id = e.target.dataset.id
            selectedPlant = plants.find(plant => plant.id === id)
            if(!selectedPlant)
                return
            clearErrors()
            document.getElementById('plant-name').value = selectedPlant.name
            document.getElementById('scientific-name').value = selectedPlant.scientificName
            document.getElementById('plant-category').value = selectedPlant.category
            document.getElementById('plant-exposure').value = selectedPlant.exposition
            document.getElementById('plant-quantity').value = selectedPlant.quantity
            document.getElementById('plant-price').value = selectedPlant.price
            document.getElementById('plant-image').value = selectedPlant.image
            dialog.showModal()
        }
       })
    container.addEventListener('click',(e) => {
        if(e.target.classList.contains('delete-btn')){
            const id = e.target.dataset.id
            plantToDelete = plants.find(plant => plant.id === id)
            if(!plantToDelete)
                return
            deletePlantName.textContent = plantToDelete.name
            deleteDialog.showModal()
        }
    })
    cancelDelete.addEventListener('click',() => {
        deleteDialog.close()
        plantToDelete = null
    })
    confirmDelete.addEventListener('click',() => {
        if (!plantToDelete)
            return
        const index = plants.findIndex(plant => plant.id === plantToDelete.id)
        if (index === -1)
            return
        plants.splice(index,1)
        savePlants(plants)
        plantToDelete = null
        deleteDialog.close()
        applyFilters(plants)
        Updatekpis(plants)
    })
    add_button.addEventListener('click', () => {
        selectedPlant = null
        form.reset()
        clearErrors()
        dialog.showModal()
    })
    close_btn.addEventListener('click', () => {
        dialog.close()
    })
    cancel_button.addEventListener('click', () => {
        dialog.close()
    })
const name = document.getElementById('plant-name')
name.addEventListener('input',()=> {
    const value = name.value
    if(!validateName(value)){
        name_error.textContent = "Name must contain at least 2 letters"
    }
    else
        name_error.textContent = ""
})
const quantity = document.getElementById('plant-quantity')
quantity.addEventListener('input', () => {
    const value = quantity.value
    if(!validateQuantity(value)){
        quantity_error.textContent = "Quantity must be a non-negative integer"
    }
    else
        quantity_error.textContent = ""
})

const price = document.getElementById('plant-price')
price.addEventListener('input', () => {
    const value = price.value
    if(!validatePrice(value)){
        price_error.textContent = "Price must be a valid number greater than 0"
    }
    else
        price_error.textContent = ""
})

const image = document.getElementById('plant-image')
image.addEventListener('input', () => {
    const value = image.value
    if(!validateImage(value)){
        image_error.textContent = "URL Invalide"
    }
    else
        image_error.textContent = ""
})
    form.addEventListener('submit', (e) => {
        e.preventDefault()
        clearErrors()
        const name = document.getElementById('plant-name').value
        if(!validateName(name)){
            name_error.textContent = "Name must contain at least 2 letters."
            return
        }
        const scientificName = document.getElementById('scientific-name').value
        const category = document.getElementById('plant-category').value
        if(!validateCategory(category)){
            category_error.textContent = "Please select a valid category."
            return
        }
        const exposure = document.getElementById('plant-exposure').value
        if(!validateExposure(exposure)){
            exposure_error.textContent = "Please select a valid exposure."
            return
        }
        const quantity = document.getElementById('plant-quantity').value
        if(!validateQuantity(quantity)){
            quantity_error.textContent = "Quantity must be a non-negative integer."
            return
        }
        const price = document.getElementById('plant-price').value
        if(!validatePrice(price)){
            price_error.textContent = "Price must be a valid number greater than 0."
            return
        }
        const image = document.getElementById('plant-image').value
        if(!validateImage(image)){
            image_error.textContent = "Please enter a valid HTTP or HTTPS URL."
            return
        }
        const new_objet = {
            id : crypto.randomUUID(),
            name : name,
            scientificName : scientificName,
            category : category,
            exposition : exposure,
            quantity:Number(quantity),
            price:Number(price),
            image : image
        }
        if(selectedPlant === null){
            plants.push(new_objet)
        }
        else{
            selectedPlant.name = name
            selectedPlant.scientificName = scientificName
            selectedPlant.category = category
            selectedPlant.exposition = exposure
            selectedPlant.quantity = Number(quantity)
            selectedPlant.price = Number(price)
            selectedPlant.image = image
        }
        savePlants(plants)
        applyFilters(plants)
        Updatekpis(plants)
        form.reset()
        dialog.close()
        console.log(plants.length)

    })
}