let entries = JSON.parse(
    localStorage.getItem("journals") || "[]"
);

let editId = null;

document.getElementById("date").value =
    new Date().toLocaleDateString("en-CA");

function saveEntry() {
    let title = document.getElementById("title").value.trim();
    let date = document.getElementById("date").value;
    let content = document.getElementById("content").value.trim();

    if (!title || !date || !content) {
        alert("Please fill all fields!");
        return;
    }

    if (editId !== null) {
        let index = entries.findIndex(e => e.id === editId);

        if (index !== -1) {
            entries[index].title = title;
            entries[index].date = date;
            entries[index].content = content;
        }

        editId = null;
    } else {
        entries.push({
            id: Date.now(),
            title: title,
            date: date,
            content: content
        });
    }

    localStorage.setItem("journals", JSON.stringify(entries));

    clearForm();
    displayEntries();

    alert("Journal saved successfully!");
}

function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    document.getElementById("date").value =
        new Date().toLocaleDateString("en-CA");
}

function displayEntries() {
    let search = document.getElementById("search")
        .value.toLowerCase();

    let container = document.getElementById("entries");
    container.innerHTML = "";

    let filtered = entries
        .filter(e =>
            e.title.toLowerCase().includes(search) ||
            e.content.toLowerCase().includes(search)
        )
        .sort((a, b) => b.date.localeCompare(a.date));

    if (filtered.length === 0) {
        container.textContent = "No journal entries found.";
        return;
    }

    filtered.forEach(e => {
        let card = document.createElement("div");
        card.className = "entry";

        let heading = document.createElement("h3");
        heading.textContent = e.title;

        let date = document.createElement("p");
        date.textContent = "Date: " + e.date;

        let content = document.createElement("p");
        content.textContent = e.content;

        let editButton = document.createElement("button");
        editButton.className = "edit";
        editButton.textContent = "Edit";
        editButton.onclick = () => editEntry(e.id);

        let deleteButton = document.createElement("button");
        deleteButton.className = "delete";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteEntry(e.id);

        card.append(heading, date, content,
                    editButton, deleteButton);

        container.appendChild(card);
    });
}

function editEntry(id) {
    let entry = entries.find(e => e.id === id);

    if (!entry) return;

    document.getElementById("title").value = entry.title;
    document.getElementById("date").value = entry.date;
    document.getElementById("content").value = entry.content;

    editId = id;
    window.scrollTo(0, 0);
}

function deleteEntry(id) {
    if (confirm("Are you sure you want to delete this entry?")) {
        entries = entries.filter(e => e.id !== id);

        localStorage.setItem("journals", JSON.stringify(entries));

        displayEntries();
    }
}

displayEntries();