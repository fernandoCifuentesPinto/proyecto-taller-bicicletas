// Datos (en memoria: se pierden al recargar)
const clientes = [];
const bicicletas = [];
// Elementos del DOM
//clientes
const formCliente = document.querySelector("#form-cliente");
const inputNombre = document.querySelector("#nombre");
const inputTelefono = document.querySelector("#telefono");
const listaClientes = document.querySelector("#lista-clientes");
const selectClienteBici = document.querySelector("#cliente-bici");
//bicicleta
const formBicicleta = document.querySelector("#form-bicicleta");
const inputModelo = document.querySelector("#modelo");
const inputProblema = document.querySelector("#problema");
const selectEstado = document.querySelector("#estado");
const listaBicicletas = document.querySelector("#lista-bicicletas");


// Registro de cliente al enviar el formulario
formCliente.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Evita la recarga de la página

    const cliente = {
        id: Date.now(), // Identificador único
        nombre: inputNombre.value,
        telefono: inputTelefono.value
    };

    clientes.push(cliente);
    mostrarClientes(); // Después del push, para incluir al nuevo
    llenarSelectClientes();
    console.log(clientes);
    formCliente.reset(); // Limpia los campos
});

// Pinta la lista de clientes desde el array
function mostrarClientes() {
    listaClientes.innerHTML = ""; // Vacía antes de pintar para no duplicar

    clientes.forEach(({nombre, telefono}) => {
        const li = document.createElement("li");
        li.textContent = `${nombre} - ${telefono}`;
        listaClientes.appendChild(li);
    })
};

function llenarSelectClientes() {
    selectClienteBici.innerHTML = "";
    clientes.forEach(({id, nombre}) => {
        const option = document.createElement("option");
        option.value = id;
        option.textContent = nombre;
        selectClienteBici.appendChild(option);
    });
}

formBicicleta.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Evita la recarga de la página

    const bicicleta = {
        id: Date.now(),
        clienteId: Number(selectClienteBici.value),
        modelo: inputModelo.value,
        problema: inputProblema.value,
        estado: selectEstado.value
    };

    bicicletas.push(bicicleta);
    mostrarBicicletas()
    console.log(bicicletas)
    formBicicleta.reset();
});

function mostrarBicicletas () {
    listaBicicletas.innerHTML = "";
    bicicletas.forEach(({id, clienteId, modelo, problema, estado}) => {
        const dueño = clientes.find(cliente => cliente.id === clienteId);
        const li = document.createElement("li");
        li.textContent = `${dueño.nombre}: ${modelo} - ${problema} (${estado})`;

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        li.appendChild(botonEliminar);
        listaBicicletas.appendChild(li);

        botonEliminar.addEventListener("click", () => {
            const posicion = bicicletas.findIndex(bici => bici.id === id);
            bicicletas.splice(posicion, 1);
            mostrarBicicletas();
        })

        const botonEstado = document.createElement("button");
        botonEstado.textContent = "Cambiar estado";
        li.appendChild(botonEstado);

        botonEstado.addEventListener("click", () => {
            const bici = bicicletas.find (bici => bici.id === id);
            if (bici.estado === "en reparación") {
                bici.estado = "listo";
            } else if (bici.estado === "listo") {
                bici.estado = "entregado";
            }
            mostrarBicicletas();
        })     
    }); 
}