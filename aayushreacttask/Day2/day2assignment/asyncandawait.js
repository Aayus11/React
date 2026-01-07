async function loadProducts(){
    try{
        const res=await fetch("https://fakestoreapi.com/products")
         const products=await res.json()
         console.log("Loaded products:",products)
    }catch(err){
        console.log("Error loading products:",err)
    }
}
loadProducts()