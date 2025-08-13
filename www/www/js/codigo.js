// ---------- CONSTANTES ----------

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

inicio();

function cerrarMenu() {
  MENU.close();
}

function inicio() {
  chequearSesion();
  eventos();
}

function eventos() {
  ROUTER.addEventListener("ionRouteDidChange", navegar);
  document
    .querySelector("#btnHacerLogin")
    .addEventListener("click", previaHacerLogin);
  document.querySelector("#btnLogoutM").addEventListener("click", hacerLogout);
  document.querySelector("#btnLogoutM").addEventListener("click", hacerLogout);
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
  document.querySelector("#btnHomeM").style.display = "block";
  document.querySelector("#btnRegistroComidaM").style.display = "block";
  document.querySelector("#btnListadoM").style.display = "block";
  document.querySelector("#btnMapaM").style.display = "block";
  document.querySelector("#btnLogoutM").style.display = "block";
}

function mostrarMenuInicial() {
  ocultarBotonesMenu();
  document.querySelector("#btnHomeM").style.display = "block";
  document.querySelector("#btnLoginM").style.display = "block";
  document.querySelector("#btnRegistroUM").style.display = "block";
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

function hacerLogin(user) {
  fetch(`${URLBASE}/login.php`, {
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
      console.log(data);
      localStorage.setItem("user", data.id);
      localStorage.setItem("apiKey", data.apiKey);
      localStorage.setItem("caloriasDiarias", data.caloriasDiarias);
      idUser = localStorage.getItem("user");
      apiKey = localStorage.getItem("apiKey");
      caloriasDiarias = localStorage.getItem("caloriasDiarias");
      ocultarPantalla();
      HOME.style.display = "block";
      mostrarMenuPro();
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
  ocultarPantalla();
  HOME.style.display = "block";
}
