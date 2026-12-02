const cards = [
    
]

const targetDiv = document.getElementById("cards");

function renderCard(card) {
    const customDiv = document.createElement("div");
    customDiv.className = "card";
    customDiv.textContent = `Task-Name : ${card.task} with priority : ${card.priority}`;
    const cross = document.createElement("p");
    cross.textContent = `X`;
    cross.id = "cross";
    customDiv.append(cross);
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


const deleteCard = document.getElementById('cross');

deleteCard.addEventListener(
    "click", (event) => {
        const btn = event.currentTag();
        console.log(btn);
    }
)