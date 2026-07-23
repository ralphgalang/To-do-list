const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function AddTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
    }
    else {
        let li = document.createElement("li");

        let check_box = document.createElement("input");
        check_box.type = "checkbox";
        check_box.className = "task";

        li.appendChild(check_box);
        li.append(inputBox.value);

        listContainer.appendChild(li);
    }

    inputBox.value = "";
}