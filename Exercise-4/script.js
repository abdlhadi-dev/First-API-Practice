
async function loadProduct(){
 try{
    const response = await fetch('https://jsonplaceholder.typicod.com/users');

     if(!response.ok){
        throw new Error("server responded with " + response.status);
     }

     const data = await response.json();
     console.log(data);

 }catch(error){
    console.log("Sorry, Wrong URl:" , error.message);
 } 
}

loadProduct();  

