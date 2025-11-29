import { selectedArtist } from "../../../script.js";
import { addItem } from "./addItem.js";
import {
  getCapturedImage,
  setCapturedImage,
} from "./addingImage/capturedImg.js";
import { initItemsPage } from "./itemsPage.js";

const addItemMenuBtn = document.querySelector("#addItemMenuBtn");
const itemMenu = document.querySelector("#itemMenu");
const cancelBtn = document.querySelector("#cancelButton");
const addItemToList = document.querySelector("#addItemToItemsList");
const itemTitle = document.querySelector("#itemTitle");
const itemDescription = document.querySelector("#itemDescription");
const itemType = document.querySelector("#itemType");
const itemPrice = document.querySelector("#itemPrice");
const itemImage = document.querySelector("#itemImage");
const isPublishedCheckbox = document.querySelector("#isPublishedCheckbox");
const photoButton = document.querySelector("#photoButton");

let listenerAdded = false;

export function handleAddItemMenu() {
  addItemMenuBtn.addEventListener("click", (e) => {
    e.preventDefault();
    itemMenu.style.display = "block";
    addItemMenuBtn.style.display = "none";
    document.body.style.overflow = "hidden";
  });

  cancelBtn.addEventListener("click", (e) => {
    e.preventDefault();
    itemMenu.style.display = "none";
    addItemMenuBtn.style.display = "block";
    document.body.style.overflow = "";
  });

  if (!listenerAdded) {
    addItemToList.addEventListener("click", addItemOnClick);
    listenerAdded = true;
  }
}

function addItemOnClick(e) {
  e.preventDefault();
  document.body.style.overflow = "";

  let capturedImg = getCapturedImage();

  addItem(
    itemTitle.value,
    itemDescription.value,
    itemType.value,
    itemPrice.value,
    capturedImg || itemImage.value,
    selectedArtist.value,
    isPublishedCheckbox.checked
  );

  itemMenu.style.display = "none";
  addItemMenuBtn.style.display = "block";

  initItemsPage(selectedArtist.value);

  itemTitle.value = "";
  itemDescription.value = "";
  itemType.value = "";
  itemPrice.value = "";
  itemImage.value = "";
  isPublishedCheckbox.checked = false;
  setCapturedImage(null);
  photoButton.style.backgroundImage = "";
}
