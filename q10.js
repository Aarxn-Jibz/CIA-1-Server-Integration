fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
    })
    .then(user => console.log(user.name))
    .catch(error => console.log("Error:", error.message));