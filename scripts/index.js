const initialCards = [
    {name: "Valle de Yosemite", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg"},
    {name:"Lago Louise", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg"},
    {name:"Montañas Calvas", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg"},
    {name:"Latemar", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg"},
    {name:"Parque Nacional de la Vanoise", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg"},
    {name:"Lago di Braies", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg"}
];

initialCards.forEach((card) => {
    console.log(`${card.name}`);
});

const editProfileButton = document.querySelector('.profile__edit-button');
const editProfilePopup = document.querySelector('#edit-popup');
const closeWindowEmergenceProfile = editProfilePopup.querySelector('.popup__close');
function openModal(modal) {
    modal.classList.add('popup_is-opened');
}
function closeModal(modal) {
    modal.classList.remove('popup_is-opened');
}
editProfileButton.addEventListener('click', () => {
    handleOpenEditModal(editProfilePopup);
});
closeWindowEmergenceProfile.addEventListener('click', () => {
    closeModal(editProfilePopup);
});
function fillProfileForm() {
    document.querySelector('.popup__input_type_name').value = document.querySelector('.profile__title').textContent;
    document.querySelector('.popup__input_type_description').value = document.querySelector('.profile__description').textContent;
}
function handleOpenEditModal(modal) {
    fillProfileForm();
    openModal(modal);
}
// Vamos a buscar el formulario en el DOM
let formElement = document.querySelector('#edit-profile-form');

// Lo siguiente es el controlador (handler) para el envío de formularios, aunque
// no se enviará a ningún sitio todavía

// Observa que el nombre de la función comienza con un verbo
// y describe exactamente lo que hace la función
function handleProfileFormSubmit(evt) {
  // Esta línea impide que el navegador
  // envíe el formulario en su forma predeterminada.
  evt.preventDefault();
  // Una vez hecho esto, podemos definir nuestra propia forma de enviar el formulario.
  // Lo explicaremos todo con más detalle después.

  // Vamos a buscar los campos del formulario en el DOM
  let nameInput = document.querySelector('.popup__input_type_name');
  let jobInput = document.querySelector('.popup__input_type_description');

  // Obtén los valores de cada campo desde la correspondiente propiedad value
  let nameValue = nameInput.value;
  let jobValue = jobInput.value;

  // Selecciona los elementos donde se introducirán los valores de los campos
  let profileNameElement = document.querySelector('.profile__title');
  let profileJobElement = document.querySelector('.profile__description');

  // Inserta nuevos valores utilizando la propiedad textContent
  // de los elementos seleccionados
  profileNameElement.textContent = nameValue;
  profileJobElement.textContent = jobValue;
  closeModal(editProfilePopup);
}

// Conecta el controlador (handler) al formulario:
// se observará el evento submit
formElement.addEventListener('submit', handleProfileFormSubmit);