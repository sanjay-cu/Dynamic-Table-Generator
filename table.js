const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");
const addBtn = document.getElementById("addBtn");
const tableBody = document.querySelector("#studentTable tbody");

addBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const course = courseInput.value.trim();

    if (!name || !age || !course) {
        alert("Please fill all fields!");
        return;
    }

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${age}</td>
        <td>${course}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    row.querySelector(".delete-btn").addEventListener("click", () => row.remove());

    tableBody.appendChild(row);

    nameInput.value = "";
    ageInput.value = "";
    courseInput.value = "";
});
