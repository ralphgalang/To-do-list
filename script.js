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

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";

        li.appendChild(check_box);
        li.append(inputBox.value);
        li.append(span);

        listContainer.appendChild(li);
    }

    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false)

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();