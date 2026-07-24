 async function getusers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const data = await response.json();
    console.log(data.name);
    console.log(data.email);
 }

 getusers();