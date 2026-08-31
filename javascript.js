// Targetting the Container
const container = document.getElementById("container");
const loader = document.getElementById("loader");

async function fetchUser() {
    try {
        loader.style.display = "block";

        // getting response from the Backend using fetch.
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        // converting the object to Json.
        const user = await res.json();
        console.log(user);
        
        displayUser(user)
    } catch (error) {
        // Creating InnerHTML for error
        container.innerHTML = "<p>Error Loading Data.....</p>"
        container.style.fontSize = "25px";
        console.log(error);
    }
    // Finally runs always
    finally{
        loader.style.display = "none";
    }
    
}
fetchUser()

async function displayUser(user) {
    user.forEach((ele)=>{
        // Creating the div element
        const card = document.createElement("div");
        // Given class for the div as "card"
        card.classList.add("card");
        // Giving innerHTML for each object
        card.innerHTML = `<h3>${ele.name}</h3>
            <p><strong>Email:</strong>${ele.email}</p>
            <p><strong>Phone:</strong>${ele.phone}</p>
            <p><strong>City:</strong>${ele.address.city}</p>
            <p><strong>Company:</strong>${ele.company.name}</p>`

            // Appending inside the container
            container.appendChild(card);
    })
    
}