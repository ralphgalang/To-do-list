const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function AddTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
    }
    else {
        let check_box = document.createElement("input");
        inputBox.type = 'checkbox';

        let li = document.createElement("li");

        li.appendChild(check_box);

        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        
    }

    inputBox.value = "";
}