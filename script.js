const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const itemList = document.getElementById("itemList");

addBtn.addEventListener("click", function() {
    const newItemText = input.value.trim();

    if (newItemText !== "") {
        const li = document.createElement("li");
        li.textContent = newItemText;

        li.addEventListener("click", function() {
            li.classList.toggle("completed");
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener("click", function(event) {
            event.stopPropagation();
            li.remove();
        });

        li.appendChild(deleteBtn);
        itemList.appendChild(li);
        input.value = "";
    }
});

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});
