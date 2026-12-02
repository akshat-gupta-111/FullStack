const cards = [
    
]

const targetDiv = document.getElementById("cards");

function renderCard(card) {
    const customDiv = document.createElement("div");
    customDiv.className = "card";
    customDiv.textContent = `Task-Name : ${card.task} with priority : ${card.priority}`;

    targetDiv.append(customDiv);
}


const form = document.getElementById('dockForm')

form.addEventListener(
    "submit", (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const task = formData.get('name');
        const priority = formData.get('priority');
        const newCard = {task, priority}
        cards.push(newCard);
        renderCard(newCard);
        form.reset();    
    }
)

for (const card of cards) {
    renderCard(card);
}