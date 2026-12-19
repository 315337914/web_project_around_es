//######################################### Variables globales del perfil de usuario ######################################

// Variables para el perfil de usuario
const editProfileButton = document.querySelector('.profile__edit-button');
const editProfilePopup = document.querySelector('#edit-popup');
const closeWindowEmergenceProfile = editProfilePopup.querySelector('.popup__close');

// Variable para el formulario de edición de perfil
const formElement = document.querySelector('#edit-profile-form');

//######################################### Variables globales de tarjetas ################################################

// Variables para las tarjetas
const cardTemplate = document.querySelector('#card-template');
const initialCards = [
    {name: "Valle de Yosemite", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg"},
    {name:"Lago Louise", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg"},
    {name:"Montañas Calvas", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg"},
    {name:"Latemar", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg"},
    {name:"Parque Nacional de la Vanoise", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg"},
    {name:"Lago di Braies", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg"}
];


// Variables para la ventana emergente de agregar tarjeta
const buttonAddCard = document.querySelector('.profile__add-button');
const addCardPopup = document.querySelector('#new-card-popup');
const closeWindowEmergenceAddCard = addCardPopup.querySelector('.popup__close');

// Variable para el formulario de agregar tarjeta
const formCardElement = document.querySelector('#new-card-form');

// Variables para la ventana emergente de imagen
const closeWindowEmergenceImage = document.querySelector('#image-popup').querySelector('.popup__close');

//######################################## Funciones generales ################################################

// Funciones para abrir y cerrar ventanas emergentes
function openModal(modal) {
    modal.classList.add('popup_is-opened');
}
function closeModal(modal) {
    modal.classList.remove('popup_is-opened');
}

//######################################## Funciones de perfil de usuario #######################################

// Función para rellenar el formulario con los datos actuales del perfil
function fillProfileForm() {
    document.querySelector('.popup__input_type_name').value = document.querySelector('.profile__title').textContent;
    document.querySelector('.popup__input_type_description').value = document.querySelector('.profile__description').textContent;
}

//######################################## Funciones de tarjetas ################################################

// Función para crear un elemento de tarjeta a partir de la plantilla
function getCardElement(name = "Sin título", link = "./images/placeholder.jpg") {
    const cardElement = cardTemplate.content.cloneNode(true);
    const cardImage = cardElement.querySelector('.card__image');
    cardImage.addEventListener('click', () => handleCardImageClick(cardImage));
    const cardTitle = cardElement.querySelector('.card__title');
    cardImage.src = link;
    cardImage.alt = name;
    cardTitle.textContent = name;
    const likeButton = cardElement.querySelector('.card__like-button');
    likeButton.addEventListener('click', () => handleCardLikeToggle(likeButton));
    const deleteButton = cardElement.querySelector('.card__delete-button');
    deleteButton.addEventListener('click', () => handleCardDelete(deleteButton));
    return cardElement;
}

// Función para renderizar una tarjeta en un contenedor específico
function renderCard(name, link, containerSelector) {
    const container = document.querySelector(containerSelector);
    const cardElement = getCardElement(name, link);
    container.prepend(cardElement);
}

//######################################## Funciones de manejo-controlador (Handler) ####################################

// Función para manejar el envío del formulario de edición de perfil
function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  const nameInput = document.querySelector('.popup__input_type_name');
  const jobInput = document.querySelector('.popup__input_type_description');
  const nameValue = nameInput.value;
  const jobValue = jobInput.value;
  const profileNameElement = document.querySelector('.profile__title');
  const profileJobElement = document.querySelector('.profile__description');
  profileNameElement.textContent = nameValue;
  profileJobElement.textContent = jobValue;
  closeModal(editProfilePopup);
}

// Función para manejar la apertura del modal de edición del perfil
function handleOpenEditModal(modal) {
    fillProfileForm();
    openModal(modal);
}

// Función para manejar el envío del formulario de agregar tarjeta
function handleCardFormSubmit(evt) {
    evt.preventDefault();
    const cardNameInput = document.querySelector('.popup__input_type_card-name');
    const cardLinkInput = document.querySelector('.popup__input_type_url');
    const cardNameValue = cardNameInput.value;
    const cardLinkValue = cardLinkInput.value;
    renderCard(cardNameValue, cardLinkValue, '.cards__list');
    closeModal(addCardPopup);
}

// Función para manejar el toggle del botón de "Me gusta" en una tarjeta
function handleCardLikeToggle(likeButton) {
    likeButton.classList.toggle('card__like-button_is-active');
}

// Función para manejar la eliminación de una tarjeta
function handleCardDelete(deleteButton) {
    const cardElement = deleteButton.closest('.card');
    cardElement.remove();
}

// Función para manejar el clic en la imagen de una tarjeta y abrir la ventana emergente de imagen
function handleCardImageClick(cardImage) {
    const imageModal = document.querySelector('#image-popup');
    const imagePopupImage = imageModal.querySelector('.popup__image');
    const imagePopupCaption = imageModal.querySelector('.popup__caption');
    imagePopupImage.src = cardImage.src;
    imagePopupImage.alt = cardImage.alt;
    imagePopupCaption.textContent = imagePopupImage.alt;
    openModal(imageModal);
}

//######################################## Eventos perfil de usuario ############################################################

// Eventos para abrir y cerrar la ventana emergente del perfil de usuario
editProfileButton.addEventListener('click', () => {
    handleOpenEditModal(editProfilePopup);
});
closeWindowEmergenceProfile.addEventListener('click', () => {
    closeModal(editProfilePopup);
});

// Agregando el evento de envío del formulario de edición de perfil
formElement.addEventListener('submit', handleProfileFormSubmit);

//######################################## Eventos tarjetas ############################################################

// Eventos para abrir y cerrar la ventana emergente de agregar tarjeta
buttonAddCard.addEventListener('click', () => {
    openModal(addCardPopup);
});
closeWindowEmergenceAddCard.addEventListener('click', () => {
    closeModal(addCardPopup);
});

// Agregando el evento de envío del formulario de agregar tarjeta
formCardElement.addEventListener('submit', handleCardFormSubmit);

// Eventos para cerrar la ventana emergente de imagen
closeWindowEmergenceImage.addEventListener('click', () => {
    const imageModal = document.querySelector('#image-popup');
    closeModal(imageModal);
});

//######################################## Programa principal ####################################################

// Renderizando las tarjetas iniciales
initialCards.forEach((card) => {
    renderCard(card.name, card.link, '.cards__list');
});

//######################################### Organización del código ################################################
//#
//#
//#
// -Variables
// -Funciones
// -Manejo-controlador (Handler)
// -Eventos
// -Programa principal
//
// >Edición de perfil de usuario
// >Manejo de tarjetas
//#
//#
//######################################### Fin de la organización del código ########################################