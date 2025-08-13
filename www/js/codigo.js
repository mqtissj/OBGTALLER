// ---------- CONSTANTES ----------

// ``

const URLBASE = "https://calcount.develotion.com/";
const MENU = document.querySelector("#menu");
const ROUTER = document.querySelector("#ruteo");
const HOME = document.querySelector("#pantalla-home");
const LOGIN = document.querySelector("#pantalla-login");
const REGITROU = document.querySelector("#pantalla-registroU");
const REGITROC = document.querySelector("#pantalla-RegistroComida");
const LISTADO = document.querySelector("#pantalla-Listado");
const INFORME = document.querySelector("#pantalla-Informe");
const MAPA = document.querySelector("#pantalla-Mapa");

let listaAlimentos = [];
let idUser, apiKey, caloriasDiarias;

// ---------- VARIABLES MAPA ----------

let miLatitud;
let miLongitud;
let mapa = null;
let posicionUsuarioIcon = L.icon({
  iconUrl: "img/user.png",
  iconSize: [25, 25],
});

let posicionPaisIcon = L.icon({
  iconUrl: "img/pais.png",
  iconSize: [25, 25],
});

let listaPaises = [];

// ---------- FUNCIONES NECESARIAS ----------

inicio();

function cerrarMenu() {
  MENU.close();
}

function inicio() {
  chequearSesion();
  eventos();
  getMiPosicion();
}

function eventos() {
  ROUTER.addEventListener("ionRouteDidChange", navegar);
  document
    .querySelector("#btnHacerLogin")
    .addEventListener("click", previaHacerLogin);
  document.querySelector("#btnLogoutM").addEventListener("click", hacerLogout);
  document
    .querySelector("#btnRegistroUM")
    .addEventListener("click", obtenerPais);
  document
    .querySelector("#btnHacerRegistroUs")
    .addEventListener("click", previaRegistroUs);
  document
    .querySelector("#btnMostrarListado")
    .addEventListener("click", previaHacerListado);

  document
    .querySelector("#btnListadoM")
    .addEventListener("click", borrarListado);
  document
    .querySelector("#btnRegistarComida")
    .addEventListener("click", previaRegistroComida);
  document.querySelector("#btnMapaM").addEventListener("click", previaMapa);
  document
    .querySelector("#btnMostrarMapa")
    .addEventListener("click", cargarInfoDelMapa);
  document
    .querySelector("#btnInformeM")
    .addEventListener("click", obtenerInforme);
}

// ---------- MOSTRAR Y OCULTAR PANTALLAS Y BOTONES ----------

function navegar(evt) {
  console.log(evt);
  ocultarPantalla();
  if (evt.detail.to == "/") HOME.style.display = "block";
  if (evt.detail.to == "/login") LOGIN.style.display = "block";
  if (evt.detail.to == "/registroU") REGITROU.style.display = "block";
  if (evt.detail.to == "/registroComida") REGITROC.style.display = "block";
  if (evt.detail.to == "/listado") LISTADO.style.display = "block";
  if (evt.detail.to == "/informe") INFORME.style.display = "block";
  if (evt.detail.to == "/mapa") MAPA.style.display = "block";
}

function ocultarPantalla() {
  HOME.style.display = "none";
  LOGIN.style.display = "none";
  REGITROU.style.display = "none";
  REGITROC.style.display = "none";
  LISTADO.style.display = "none";
  INFORME.style.display = "none";
  MAPA.style.display = "none";
}

function chequearSesion() {
  ocultarBotonesMenu();
  if (localStorage.getItem("user") != null) {
    idUser = localStorage.getItem("user");
    apiKey = localStorage.getItem("apiKey");
    caloriasDiarias = localStorage.getItem("caloriasDiarias");
    mostrarMenuPro();
    obtenerPais();
  } else {
    mostrarMenuInicial();
  }
}

function ocultarBotonesMenu() {
  document.querySelector("#btnHomeM").style.display = "none";
  document.querySelector("#btnLoginM").style.display = "none";
  document.querySelector("#btnRegistroUM").style.display = "none";
  document.querySelector("#btnRegistroComidaM").style.display = "none";
  document.querySelector("#btnListadoM").style.display = "none";
  document.querySelector("#btnInformeM").style.display = "none";
  document.querySelector("#btnMapaM").style.display = "none";
  document.querySelector("#btnLogoutM").style.display = "none";
}

function mostrarMenuPro() {
  ocultarBotonesMenu();
  obtenerAlimentos();
  document.querySelector("#btnHomeM").style.display = "block";
  document.querySelector("#btnRegistroComidaM").style.display = "block";
  document.querySelector("#btnListadoM").style.display = "block";
  document.querySelector("#btnInformeM").style.display = "block";
  document.querySelector("#btnMapaM").style.display = "block";
  document.querySelector("#btnLogoutM").style.display = "block";
}

function mostrarMenuInicial() {
  ocultarBotonesMenu();
  document.querySelector("#btnHomeM").style.display = "block";
  document.querySelector("#btnLoginM").style.display = "block";
  document.querySelector("#btnRegistroUM").style.display = "block";
}

function volverAlHome() {
  ocultarPantalla();
  HOME.style.display = "block";
}

// ---------- FUNCIONES DE MENSAJES----------

function errorCallBack(error) {
  mostrarMensaje("ERROR", null, error, 2000);
}

function mostrarMensaje(tipo, titulo, texto, duracion) {
  const toast = document.createElement("ion-toast");
  toast.header = titulo;
  toast.message = texto;
  if (!duracion) {
    duracion = 2000;
  }
  toast.duration = duracion;
  if (tipo === "ERROR") {
    toast.color = "danger";
    toast.icon = "alert-circle-outline";
  } else if (tipo === "WARNING") {
    toast.color = "warning";
    toast.icon = "warning-outline";
  } else if (tipo === "SUCCESS") {
    toast.color = "success";
    toast.icon = "checkmark-circle-outline";
  }

  document.body.appendChild(toast);
  toast.present();
}

// ---------- FUNCION DE FECHAS----------

function obtenerFechaActualFormateada() {
  const now = new Date();
  const year = now.getFullYear().toString();
  let month = (now.getMonth() + 1).toString();
  if (month.length === 1) {
    month = `0${month}`;
  }
  let day = now.getDate().toString();
  if (day.length === 1) {
    day = `0${day}`;
  }
  return `${year}-${month}-${day}`;
}
// ---------- FUNCIONES DEL LOGIN ----------

function previaHacerLogin() {
  let usuario = document.querySelector("#txtLoginUsuario").value;
  let password = document.querySelector("#txtLoginPass").value;

  let user = new Object();
  user.usuario = usuario;
  user.password = password;

  hacerLogin(user);
}

``;

function hacerLogin(user) {
  fetch(`${URLBASE}login.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (data.codigo == 404 || data.codigo == 409) {
        mostrarMensaje("ERROR", "Error", "Por favor intente nuevamente", 2000);
      } else {
        localStorage.setItem("user", data.id);
        localStorage.setItem("apiKey", data.apiKey);
        localStorage.setItem("caloriasDiarias", data.caloriasDiarias);
        idUser = localStorage.getItem("user");
        apiKey = localStorage.getItem("apiKey");
        caloriasDiarias = localStorage.getItem("caloriasDiarias");
        volverAlHome();
        obtenerPais();
        mostrarMenuPro();
        mostrarMensaje(
          "SUCCESS",
          "Has iniciado sesion correctamente",
          "Bienvenido de nuevo",
          2000
        );
      }
    })

    .catch(function (error) {
      console.log(error);
    });
}

function hacerLogout() {
  localStorage.removeItem("user");
  localStorage.removeItem("apiKey");
  localStorage.removeItem("caloriasDiarias");

  mostrarMenuInicial();
  volverAlHome();
  mostrarMensaje(
    "SUCCESS",
    "Se ha cerrado sesión correctamente.",
    "Hasta pronto!",
    2000
  );
}

// ---------- FUNCIONES DEL REGISTRO  ----------

function obtenerPais() {
  fetch(`${URLBASE}paises.php`)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      cargarPaisesAlSelect(data);
    })
    .catch(function (error) {
      console.log(error);
    });
}

function cargarPaisesAlSelect(data) {
  listaPaises = data.paises;
  linea = "";
  for (let unPais of listaPaises) {
    linea += `<ion-select-option value=${unPais.id}>${unPais.name}</ion-select-option>`;
  }
  document.querySelector("#selectPaisRegistro").innerHTML = linea;
}

function previaRegistroUs() {
  let usuario = document.querySelector("#txtUsuarioRegistro").value;
  let password = document.querySelector("#txtPassRegistro").value;
  let pais = document.querySelector("#selectPaisRegistro").value;
  let caloriasDiarias = parseInt(
    document.querySelector("#numCaloriasRegistroUs").value
  );

  let nuevoUser = new Object();
  nuevoUser.usuario = usuario;
  nuevoUser.password = password;
  nuevoUser.idpais = pais;
  nuevoUser.caloriasDiarias = caloriasDiarias;

  hacerRegistroU(nuevoUser);
}

function hacerRegistroU(nuevoUser) {
  fetch(`${URLBASE}usuarios.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(nuevoUser),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log(data);
      if (data.codigo == 404 || data.codigo == 409) {
        mostrarMensaje("ERROR", "Error", "Por favor intente nuevamente", 2000);
      } else {
        localStorage.setItem("user", data.id);
        localStorage.setItem("apiKey", data.apiKey);
        localStorage.setItem("caloriasDiarias", data.caloriasDiarias);
        idUser = localStorage.getItem("user");
        apiKey = localStorage.getItem("apiKey");
        caloriasDiarias = localStorage.getItem("caloriasDiarias");
        volverAlHome();
        mostrarMenuPro();
        obtenerPais();
        mostrarMensaje("SUCCESS", "Registro exitoso", "Bienvenido!", 2000);
      }
    })
    .catch(function (error) {
      console.log(error);
    });
}

// ---------- FUNCIONES DEL LISTADO  ----------

function obtenerNombreAlimentos(idAlimento) {
  for (let unA of listaAlimentos) {
    if (unA.id == idAlimento) return unA.nombre;
  }
}
function obtenerCalorias(idAlimento) {
  for (let unA of listaAlimentos) {
    if (unA.id == idAlimento) return unA.calorias;
  }
}

function obtenerTipo(idAlimento) {
  for (let unA of listaAlimentos) {
    if (unA.id == idAlimento) {
      porcion = unA.porcion;
      let ultimaLetra = porcion[porcion.length - 1];
      if (ultimaLetra === "g") return "gramos";
      if (ultimaLetra === "u") return "unidades";
      return "mililitros";
    }
  }
}

function previaHacerListado() {
  document.querySelector("#contenedorListado").innerHTML = "";
  console.log(apiKey);
  console.log(idUser);
  fetch(`${URLBASE}registros.php?idUsuario=${idUser}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      apikey: apiKey,
      iduser: idUser,
    },
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (respuesta) {
      console.log("anda");
      hacerListado(respuesta);
    });
}

function hacerListado(lista) {
  console.log(lista);
  const fechaInicial = document.querySelector("#dateTime1Listado").value.trim();
  const fechaFinal = document.querySelector("#dateTime2Listado").value.trim();
  let verRegistro = ``;

  if (fechaInicial === "" || fechaFinal == "") {
    alert("sin fechas");
  } else {
    if (fechaInicial > fechaFinal) {
      mostrarMensaje(
        "ERROR",
        "Error",
        "La fecha final no puede ser menor a la inicial.",
        2000
      );
    } else {
      for (let registro of lista.registros) {
        if (registro.fecha >= fechaInicial && registro.fecha <= fechaFinal) {
          let alimento = registro.idAlimento;
          let nombre = obtenerNombreAlimentos(alimento);
          let calorias = obtenerCalorias(alimento);
          let unidad = obtenerTipo(alimento);
          document.querySelector("#dateTime1Listado").value = "";
          document.querySelector("#dateTime2Listado").value = "";

          verRegistro += ` <ion-item>

                              <ion-label>
                              <ion-thumbnail slot="start">
                              <img src="https://calcount.develotion.com/imgs/${alimento}.png" width="100"/>
                              </ion-thumbnail>
                                    <h2>Nombre: ${nombre}</h2>
                                    <p>Cantidad: ${registro.cantidad} ${unidad} </p>
                                    <p>Calorias por porcion: ${calorias}</p>
                                    <p>Fecha: ${registro.fecha} </p>

                              </ion-label>
                              <ion-button onclick = "eliminarRegistro(${registro.id})">Eliminar</ion-button>
                              </ion-item>`;
        }
      }
    }
  }
  mostrarMenuPro();
  document.querySelector("#contenedorListado").innerHTML = verRegistro;
}

function borrarListado() {
  document.querySelector("#contenedorListado").innerHTML = "";
}

function eliminarRegistro(registro) {
  fetch(`${URLBASE}registros.php?idRegistro=${registro}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      apikey: apiKey,
      iduser: idUser,
    },
    body: { idRegistro: registro },
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (data && data.error) {
        throw data.error;
      } else {
        mostrarMensaje(
          "SUCCESS",
          "Listo!",
          "El registro se ha eliminado correctamente",
          2000
        );
        previaHacerListado();
      }
    })
    .catch(errorCallBack);
}

// ---------- FUNCIONES DEL REGISTRO DE COMIDA ----------

function obtenerAlimentos() {
  fetch(`${URLBASE}alimentos.php`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      apikey: apiKey,
      iduser: idUser,
    },
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (respuesta) {
      cargarAlimentosAlSelect(respuesta);
    })
    .catch(function (error) {
      console.log(error);
    });
}

function cargarAlimentosAlSelect(respuesta) {
  listaAlimentos = respuesta.alimentos;
  linea = "";
  for (let unAlimento of listaAlimentos) {
    linea += `<ion-select-option value=${unAlimento.id}>${unAlimento.nombre}</ion-select-option>`;
  }
  document.querySelector("#selectAlimentoRC").innerHTML = linea;
}

function previaRegistroComida() {
  let alimento = parseInt(document.querySelector("#selectAlimentoRC").value);
  let cantidad = parseInt(document.querySelector("#numCantidadRC").value);
  let fecha = document.querySelector("#dateTimeRC").value.trim();

  let nuevoAlimento = new Object();
  nuevoAlimento.idAlimento = alimento;
  nuevoAlimento.idUsuario = idUser;
  nuevoAlimento.cantidad = cantidad;
  nuevoAlimento.fecha = fecha;

  hacerRegistroAlimento(nuevoAlimento);
}

function hacerRegistroAlimento(nuevoAlimento) {
  fetch(`${URLBASE}registros.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: apiKey,
      iduser: idUser,
    },
    body: JSON.stringify(nuevoAlimento),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log(data);
      console.log(data.codigo);
      if (data.codigo === 200) {
        volverAlHome();
        mostrarMensaje(
          "SUCCESS",
          "Registro de alimento exitoso",
          "Se ha registrado la ingesta",
          2000
        );
        document.querySelector("#selectAlimentoRC").value = "";
        document.querySelector("#numCantidadRC").value = "";
        document.querySelector("#dateTimeRC").value = "";
      } else {
        mostrarMensaje("ERROR", "Error", "Por favor intente nuevamente");
      }
    })
    .catch(function (error) {
      console.log(error);
    });
}

// ---------- FUNCIONES DE MAPA ----------

function getMiPosicion() {
  navigator.geolocation.getCurrentPosition(miUbicacion);
}

function miUbicacion(position) {
  miLatitud = Number(position.coords.latitude);
  miLongitud = Number(position.coords.longitude);
  alert(miLatitud);
  alert(miLongitud);
}

function previaMapa() {
  ocultarPantalla();
  MAPA.style.pdisplay = "block";
  armarMapa();
}

function armarMapa() {
  if (!mapa) {
    mapa = L.map("mapa-de-usuarios").setView([miLatitud, miLongitud], 5);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 11,
      attribution:
        '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(mapa);

    markerUsuario = L.marker([miLatitud, miLongitud], {
      icon: posicionUsuarioIcon,
    }).addTo(mapa);
  }
}

function btnMapaDeRegistrosBuscarHandler() {
  cargarInfoDelMapa();
}

function cargarInfoDelMapa() {

  fetch(`${URLBASE}usuariosPorPais.php`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "apikey": apiKey,
      "iduser": idUser
    },
  })
    .then((response) => {
      console.log(response);
      return response.json();
    })
    .then( (data) => {
      console.log(data);
      if (
        data &&
        data.codigo === 200 &&
        data.paises &&
        data.paises.length > 0
      ) {
        marcarPaisesEnMapa(data);
      } else {
        mostrarMensaje(
          "WARNING",
          "¡Atención!",
          "No se han encontado paises con usuarios registrados."
        );
      }
    })
    .catch((error) => console.log(error));
}


function marcarPaisesEnMapa(data) {
  let markerPais, latP, longP;
  console.log(data);
  let filtro = Number(
    document.querySelector("#txtMapaDeRegistrosFiltro").value
  );
  for (let unP of data.paises) {
    if (esSudamericano(unP.id)) {
      if (unP.cantidadDeUsuarios >= filtro) {
        latP = obtenerLatitudPais(unP.id);
        longP = obtenerLongitudPais(unP.id);
        markerPais = L.marker([latP, longP], { icon: posicionPaisIcon }).addTo(
          mapa
        );
      }
    }
  }
}

function esSudamericano(idPais) {
  for (let unP of listaPaises) {
    if (unP.id == idPais) return true;
  }
  return false;
}
function obtenerLatitudPais(idPais) {
  for (let unP of listaPaises) {
    if (unP.id == idPais) return unP.latitude;
  }
}
function obtenerLongitudPais(idPais) {
  for (let unP of listaPaises) {
    if (unP.id == idPais) return unP.longitude;
  }
}

// ---------- FUNCIONES DEL INFORME ----------

function obtenerInforme() {
  let caloriasTot;
  let caloriasHoy;
  console.log(idUser);
  console.log(apiKey);

  fetch(`${URLBASE}registros.php?idUsuario=${idUser}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      apiKey: apiKey,
      iduser: idUser,
    },
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (respuesta) {
      mostrarInforme(respuesta);
    });
}

function mostrarInforme(data) {
  alert("Muestra");
  let caloriasTot ;
  let caloriasHoy ;
  console.log(data.registros);
  for (let unR of data.registros) {
    let alimentoBuscado = unR.idAlimento;
    console.log(alimentoBuscado);
    let cantidadActual = unR.cantidad;
    let caloriasActual = obtenerCalorias(alimentoBuscado);

    // console.log(caloriasActual);
    caloriasTot += caloriasActual * cantidadActual;
  }

  document.querySelector("#txtCaloriasTotales").innerHTML = caloriasTot;

  let hoy = new Date();

  for (let m of data.registros) {
    let fechaRegistro = new Date(m.fecha);
    hoy.setHours(0, 0, 0, 0);
    if (fechaRegistro.getTime() === hoy) {
      let alimentoBuscado2 = m.idAlimento;
      let cantidadActualHoy = m.cantidad;
      let caloriasActualHoy = obtenerCalorias(alimentoBuscado2);
      caloriasHoy += caloriasActualHoy * cantidadActualHoy;
    }
  }

  document.querySelector("#txtCaloriasDiarias").innerHTML = caloriasHoy;
}
sdsd