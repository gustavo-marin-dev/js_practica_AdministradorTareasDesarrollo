const pendienteCantidad = document.querySelector("#pendietes");
const enProcesoCantidad = document.querySelector("#enProceso");
const completadasCantidad = document.querySelector("#completadas");

const tituloInput = document.querySelector("#titulo");
const descripcionInput = document.querySelector("#descripcion");
const prioridadInput = document.querySelector("#prioridad");
const fechaInput = document.querySelector("#fecha");

const formulario = document.querySelector("#formulario-tarea");
const contenedorTareas = document.querySelector("#tarjetaTareas");

const filtroTareasInput = document.querySelector("#filtro");

tituloInput.addEventListener("change", datosTarea);
descripcionInput.addEventListener("change", datosTarea);
prioridadInput.addEventListener("change", datosTarea);
fechaInput.addEventListener("change", datosTarea);

formulario.addEventListener("submit", submitTarea);

filtroTareasInput.addEventListener("change", filtroEstados);

let editando = false;

// Objeto de tarea
const tareaObj = {
  id: generarId(),
  titulo: "",
  descripcion: "",
  prioridad: "",
  fecha: "",
  estado: "Pendiente",
};

// clase para el manejo de tareas
class AdminTareas {
  constructor() {
    this.tareasArray = [];
    this.todasTareasArray = [];
  }

  // almacenamos las tareas en un array para tener un conjunto de tareas
  agregarTarea(tarea) {
    this.tareasArray = [...this.tareasArray, tarea];
    this.todasTareasArray = [...this.tareasArray];
    this.mostrarTarjeta(this.tareasArray);
    this.contadorTareas();
  }

  mostrarTarjeta(arrayTareas) {
    this.limpiarHTML();

    arrayTareas.forEach((tarea) => {
      const { id, titulo, descripcion, prioridad, fecha } = tarea;

      const divTarjetaTarea = document.createElement("DIV");
      divTarjetaTarea.classList.add(
        "bg-white",
        "rounded-xl",
        "shadow-lg",
        "p-6",
        "mb-5",
      );
      const divTarjetaDatos = document.createElement("DIV");
      divTarjetaDatos.classList.add("flex", "justify-between", "items-start");
      const divTarjetaTitulo = document.createElement("DIV");
      const hTarjetaTitulo = document.createElement("H3");
      hTarjetaTitulo.classList.add("text-xl", "font-bold");
      hTarjetaTitulo.textContent = titulo;
      const pTarjetaDescripcion = document.createElement("P");
      pTarjetaDescripcion.classList.add("text-slate-500", "mt-2");
      pTarjetaDescripcion.textContent = descripcion;
      const spanTarjetaPrioridad = document.createElement("SPAN");
      spanTarjetaPrioridad.classList.add(
        "text-white",
        "px-3",
        "py-1",
        "rounded-full",
        "text-sm",
        "font-semibold",
      );
      switch (prioridad) {
        case "Alta":
          spanTarjetaPrioridad.classList.add("bg-red-500");
          break;
        case "Media":
          spanTarjetaPrioridad.classList.add("bg-yellow-500");
          break;
        case "Baja":
          spanTarjetaPrioridad.classList.add("bg-green-500");
          break;
        default:
          break;
      }
      spanTarjetaPrioridad.textContent = prioridad;
      const divTarjetaFecha = document.createElement("DIV");
      divTarjetaFecha.classList.add("mt-4");
      const pTarjetaFecha = document.createElement("P");
      pTarjetaFecha.textContent = `Fecha Limite: ${fecha}`;
      const divTarjetaButtons = document.createElement("DIV");
      divTarjetaButtons.classList.add("flex", "gap-3", "mt-6");
      const btnCompletar = document.createElement("BUTTON");
      btnCompletar.classList.add(
        "bg-green-500",
        "hover:bg-green-600",
        "text-white",
        "px-4",
        "py-2",
        "rounded-lg",
        "font-semibold",
      );
      btnCompletar.textContent = "Completar";
      btnCompletar.onclick = () => this.completarTarea(id);

      const btnEditar = document.createElement("BUTTON");
      btnEditar.classList.add(
        "bg-blue-500",
        "hover:bg-blue-600",
        "text-white",
        "px-4",
        "py-2",
        "rounded-lg",
        "font-semibold",
      );
      btnEditar.textContent = "Editar";
      const clone = { ...tarea };
      btnEditar.onclick = () => cargarEdicion(clone);

      const btnEliminar = document.createElement("BUTTON");
      btnEliminar.classList.add(
        "bg-red-500",
        "hover:bg-red-600",
        "text-white",
        "px-4",
        "py-2",
        "rounded-lg",
        "font-semibold",
      );
      btnEliminar.textContent = "Eliminar";
      btnEliminar.onclick = () => this.eliminar(id);

      divTarjetaTarea.appendChild(divTarjetaDatos);
      divTarjetaDatos.appendChild(divTarjetaTitulo);
      divTarjetaTitulo.appendChild(hTarjetaTitulo);
      divTarjetaTitulo.appendChild(pTarjetaDescripcion);
      divTarjetaDatos.appendChild(spanTarjetaPrioridad);
      divTarjetaTarea.appendChild(divTarjetaFecha);
      divTarjetaFecha.appendChild(pTarjetaFecha);
      divTarjetaTarea.appendChild(divTarjetaButtons);
      divTarjetaButtons.appendChild(btnCompletar);
      divTarjetaButtons.appendChild(btnEditar);
      divTarjetaButtons.appendChild(btnEliminar);
      contenedorTareas.appendChild(divTarjetaTarea);
    });
  }

  limpiarHTML() {
    while (contenedorTareas.firstChild) {
      contenedorTareas.removeChild(contenedorTareas.firstChild);
    }
  }

  contadorTareas() {
    let tareasPendientes = 0;
    let tareasEnProgreso = 0;
    let tareasCompletadas = 0;
    this.tareasArray.forEach((tarea) => {
      switch (tarea.estado) {
        case "Pendientes":
          tareasPendientes += 1;
          break;

        case "Completadas":
          tareasCompletadas += 1;

          break;
        default:
          break;
      }

      pendienteCantidad.textContent = tareasPendientes;
      completadasCantidad.textContent = tareasCompletadas;
    });
  }

  completarTarea(id) {
    this.tareasArray.forEach((tarea) => {
      if (tarea.id === id) {
        tarea.estado = "Completadas";
      }
    });

    this.contadorTareas();
  }

  editar(tareaActualizada) {
    this.tareasArray = this.tareasArray.map((tarea) =>
      tarea.id === tareaActualizada.id ? tareaActualizada : tarea,
    );
    this.mostrarTarjeta(this.tareasArray);
  }

  eliminar(id) {
    this.tareasArray = this.tareasArray.filter((tarea) => tarea.id !== id);
    this.mostrarTarjeta(this.tareasArray);
  }

  filtrandoEstadosTareas(estado) {
    console.log(this.todasTareasArray);

    const filtroArray = this.tareasArray.filter(
      (tarea) => tarea.estado === estado,
    );

    if (filtroArray.length > 0) {
      this.tareasArray = [...filtroArray];
    } else {
      this.tareasArray = [...this.todasTareasArray];
    }
    this.mostrarTarjeta(this.tareasArray);
  }
}

const tarea = new AdminTareas();

// FUNACIONES
// genera id unico
function generarId() {
  return Math.random().toString(36).substring(2) + Date.now();
}

// agregar los datos del input al Objeto por medio del name de html como
// el name es igual al key del objeto, lo utilizamos para llenar el objeto
function datosTarea(e) {
  tareaObj[e.target.name] = e.target.value;
}

function submitTarea(e) {
  e.preventDefault();

  if (editando) {
    tarea.editar({ ...tareaObj });
  } else {
    tarea.agregarTarea({ ...tareaObj });
  }

  formulario.reset();
  reiniciarObjTarea();
  editando = false;
}

function reiniciarObjTarea() {
  Object.assign(tareaObj, {
    id: generarId(),
    titulo: "",
    descripcion: "",
    prioridad: "",
    fecha: "",
    estado: "Pendiente",
  });
}

function cargarEdicion(tarea) {
  Object.assign(tareaObj, tarea);

  const { titulo, descripcion, prioridad, fecha } = tarea;

  tituloInput.value = titulo;
  descripcionInput.value = descripcion;
  prioridadInput.value = prioridad;
  fechaInput.value = fecha;

  editando = true;
}

function filtroEstados(e) {
  tarea.filtrandoEstadosTareas(e.target.value);
}
