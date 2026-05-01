function addLead() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let status = document.getElementById("status").value;

    if (name === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    let list = document.getElementById("list");

    let item = document.createElement("li");
    item.innerText = name + " | " + email + " | " + status;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = function() {
        item.remove();
    };

    item.appendChild(deleteBtn);
    list.appendChild(item);

    /* ✅ FIX: Clear input fields after adding */
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}