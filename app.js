const clientes = [];

const formCliente = document.querySelector("#form-cliente");
const inputNombre = document.querySelector("#nombre");
const inputTelefono = document.querySelector("#telefono");
const listaClientes = document.querySelector("#lista-clientes");

formCliente.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const cliente = {
        id: Date.now(),
        nombre: inputNombre.value,
        telefono: inputTelefono.value
    };
    clientes.push(cliente);
    mostrarClientes();
    console.log(clientes);
    formCliente.reset();
});

function mostrarClientes() {
    listaClientes.innerHTML = "";
    clientes.forEach(({nombre, telefono}) => {
        const li = document.createElement("li");
        li.textContent = `${nombre} - ${telefono}`;
        listaClientes.appendChild(li);
    })
};