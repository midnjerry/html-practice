const element = document.querySelector(".dog");
const elements = document.querySelectorAll(".cat");
const alertButton = document.getElementById("alert-button");
const dataElements = document.getElementById("data-table-body");
const getButton = document.getElementById("get-persons-button");
let persons = [
  { id: 1, picture: "jerry.png", name: "Jerry", age: 24, color: "red" },
  { id: 2, picture: "juanluis.png", name: "Juanluis", age: 24, color: "teal" },
  { id: 3, picture: "andrew.png", name: "Andrew", age: 24, color: "clear" },
  {
    id: 4,
    picture: "maichelle2.png",
    name: "Maichelle",
    age: 24,
    color: "purple",
  },
  { id: 10, picture: "toothless.jpg", name: "Ethan", age: 24, color: "yellow" },
  { id: 11, picture: "alissa.png", name: "Alissa", age: 24, color: "pink" },
];

const color = "clear";
if (element != null) {
  console.log("Element is loaded: " + element);
  const original = element.innerText;
  element.innerText = `I was modified by JavaScript and the original was ${original}`;
} else {
  console.log("element was not found");
}

for (let e of elements) {
  e.innerHTML = e.innerHTML + " <button>says the cat</button>";
}

function onButtonClick() {
  alert("You just clicked the button");
}

alertButton.addEventListener("click", onButtonClick);
alertButton.addEventListener("wheel", () => {
  alertButton.classList.toggle("active");
});

function getPersonsFromBackend() {
  return persons;
}

function displayRecords() {
  dataElements.innerHTML = "";
  for (let person of persons) {
    dataElements.innerHTML =
      dataElements.innerHTML +
      `<tr>
          <td><img width="100" src="${person.picture}"></td>
          <td>${person.id}</td>
          <td>${person.name}</td><td>${person.age}</td><td>${person.color}</td>
          <td><button id="edit-${person.id}">Edit</button>
          <button id="delete-${person.id}">Delete</button></td>
          </tr>`;    
  }
  
  for (let person of persons){
    document
      .getElementById(`edit-${person.id}`)
      .addEventListener("click", () => {
        console.log('edit button click');
        alert(
          `You either load a popup-form or go to the "details" page for object ${person.id}`
        );
      });

    document
      .getElementById(`delete-${person.id}`)
      .addEventListener("click", () => {
        console.log('delete button click');
        persons = persons.filter((p) => p.id !== person.id);        
        displayRecords();
      });
  }

}

getButton.addEventListener("click", () => {
  persons = getPersonsFromBackend();
  displayRecords();
});
