export async function Fetchplant(){
    try{
        const response = await fetch('./data/plants.json')
        if(!response.ok)
            throw new Error(`HTTP ERROR ${response.status}`)
        const data = await response.json()
        return data
    }
    catch (err){
        console.error(err)
    }
}