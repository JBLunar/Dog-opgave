// Write cool js hwere

const url = "https://dog.ceo/api/breeds/image/ranom";
const img = document.querySelector("#dogImage");
const button = document.querySelector("#newDogBtn");

fetchDog(); 

button.addEventListener("click", fetchDog); 

async function fetchDog() {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();
        console.log(data);
        img.src = data.message;
    } catch (error) {
        console.log(error);
        img.src = "assets/img/Error.jpg";
    } finally {
        console.log("Request finished");
    }
}

