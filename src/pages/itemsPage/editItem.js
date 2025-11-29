import { artistName, getStoredItems } from "../../../script.js";
import { capturedImage } from "./addingImage/capturedImg.js";
import { initItemsPage } from "./itemsPage.js";

const publishCheckbox = document.querySelector("#isPublishedCheckbox");
const title = document.querySelector("#editItemTitle");
const description = document.querySelector("#editItemDescription");
const type = document.querySelector("#editItemType");
const price = document.querySelector("#editItemPrice");
const img = document.querySelector("#editItemImage");
const editBtn = document.querySelector("#editItem");
const editMenu = document.querySelector("#editMenu");
const cancelBtn = document.querySelector("#cancelEdit");

let currentEditId = null;

export function editItem(id) {
  const items = getStoredItems();
  const selectedItem = items.find((item) => item.id == id);

  currentEditId = id;

  title.value = selectedItem.title;
  publishCheckbox.checked = selectedItem.isPublished;
  description.value = selectedItem.description;
  type.value = selectedItem.type;
  price.value = selectedItem.price;
  img.value = selectedItem.image;

  cancelBtn.addEventListener("click", (e) => {
    e.preventDefault();
    editMenu.style.display = "none";
    initItemsPage(artistName);
  });

  editBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (currentEditId === null) return;

    const items = getStoredItems();
    const selectedItem = items.find((item) => item.id == currentEditId);

    selectedItem.title = title.value;
    selectedItem.description = description.value;
    selectedItem.type = type.value;
    selectedItem.price = Number(price.value);
    selectedItem.image = capturedImage || img.value;
    selectedItem.isPublished = publishCheckbox.checked;

    localStorage.setItem("items", JSON.stringify(items));
    editMenu.style.display = "none";
    document.body.style.overflow = "";

    initItemsPage(artistName);
  });
}
