let tareas = [];
let contadorId = 0;


function crearTarea(titulo, prioridad) {
	contadorId++;
	return {
		id: contadorId,
		titulo: titulo,
		prioridad: prioridad,
		estado: "pendiente"
	}
}

function renderizarTablero() {
	// <div id="lista-pendiente"> </div>
	document.querySelector("#lista-pendiente").innerHTML = ""; 
	document.querySelector("#lista-progreso").innerHTML = ""; 
	document.querySelector("#lista-hecho").innerHTML = ""; 

	tareas.forEach(() => {
		const columna = document.querySelector(`#lista-${tarea.estado}`);
		columna.appendChild(crearTarjetaHTML(tarea))
	})

	actualizarContador()
}

function actualizarContador() {
	const pendientes = tareas.filter((t) => {return t.estado !== "hecho"}).length
	document.querySelector("#contador-pendientes").textContent = `${pendientes} tarea${pendientes === 1 ? "" : "s"}`
}

function crearTarjetaHTML(tarea) {
	const tarjeta = document.createElement("div");
	tarjeta.classList.add("tarjeta");
	tarjeta.dataset.prioridad = tarea.prioridad;
	tarjeta.dataset.id = tarea.id;

	const titulo = document.createElement("p");
	titulo.textContent = tarea.titulo;
	
	const acciones = document.createElement("div");
	acciones.classList.add("acciones");

	const btnAvanzar = document.createElement("button");
	btnAvanzar.textContent = "Avanzar ->";
	btnAvanzar.classList.add("btn-avanzar");

	const btnEliminar = document.createElement("button");
	btnEliminar.textContent = "Eliminar X";
	btnEliminar.classList.add("btn-eliminar");

	acciones.appendChild(btnAvanzar);
	acciones.appendChild(btnEliminar);
	tarjeta.appendChild(titulo);
	tarjeta.appendChild(acciones);

	return tarjeta;
}
