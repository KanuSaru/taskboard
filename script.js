let tasks = [];
let idCounter = 0;


function createTask(title, priority) {
	idCounter++;
	return {
		id: idCounter,
		title: title,
		priority: priority,
		status: "todo"
	}
}

function renderBoard() {
	// <div id="list-todo"> </div>
	document.querySelector("#list-todo").innerHTML = ""; 
	document.querySelector("#list-doing").innerHTML = ""; 
	document.querySelector("#list-done").innerHTML = ""; 

	tasks.forEach(() => {
		const column = document.querySelector(`#list-${task.status}`);
		column.appendChild(createCardElement(task))
	})

	updateCounter()
}

function updateCounter() {
	const pending = tasks.filter((t) => {return t.status !== "done"}).length
	document.querySelector("#pending-count").textContent = `${pending} pending task${pending === 1 ? "" : "s"}`
}

function createCardElement(task) {
	const card = document.createElement("div");
	card.classList.add("card");
	card.dataset.priority = task.priority;
	card.dataset.id = task.id;

	const title = document.createElement("p");
	title.textContent = task.title;
	
	const actions = document.createElement("div");
	actions.classList.add("actions");

	const btnAdvance = document.createElement("button");
	btnAdvance.textContent = "Advance ->";
	btnAdvance.classList.add("btn-advance");

	const btnDelete = document.createElement("button");
	btnDelete.textContent = "Delete X";
	btnDelete.classList.add("btn-delete");

	actions.appendChild(btnAdvance);
	actions.appendChild(btnDelete);
	card.appendChild(title);
	card.appendChild(actions);

	return card;
}
