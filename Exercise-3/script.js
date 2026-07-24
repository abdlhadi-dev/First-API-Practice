

async function createUser(){
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "Post",
    headers:{"Content-Type": "application/json"},
    body: JSON.stringify({
        title:"My First  user title"
    })
  });

const data = await response.json();
// data.forEach((user) => {
//     console.log(user.title);
// })
console.log(data);
}
createUser();
