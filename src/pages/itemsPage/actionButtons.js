import { artistName, getStoredItems } from "../../../script.js";
import { startTimer } from "../../utils/timer.js";
import { editItem } from "./editItem.js";

import { initItemsPage } from "./itemsPage.js";

export function handleActionButtons() {
  const items = getStoredItems();
  const editButtons = document.querySelectorAll("#editButton");
  const removeButtons = document.querySelectorAll("#removeButton");
  const publishButtons = document.querySelectorAll("#publishButton");
  const auctionButtons = document.querySelectorAll("#auctionButton");
  const editMenu = document.querySelector("#editMenu");
  let itemsContainer = document.querySelector("#itemsContainer");

  function deleteItem(id) {
    const updatedItems = items.filter((item) => item.id != id);

    localStorage.setItem("items", JSON.stringify(updatedItems));
  }

  function publishUnpublish(id) {
    const selectedItem = items.find((item) => item.id == id);
    if (!selectedItem) return;

    selectedItem.isPublished = !selectedItem.isPublished;

    localStorage.setItem("items", JSON.stringify(items));
  }

  function sendToAuction(id) {
    const selectedItem = items.find((item) => item.id == id);
    selectedItem.isAuctioning = true;

    localStorage.setItem("items", JSON.stringify(items));

    startTimer(120);
  }

  editButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      editMenu.style.display = "block";

      let itemsContainer = document.querySelector("#itemsContainer");

      itemsContainer.innerHTML = "";
      editItem(btn.value);
    });
  });
  removeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      deleteItem(btn.value);
      initItemsPage(artistName);
    });
  });
  publishButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      publishUnpublish(btn.value);
      initItemsPage(artistName);
    });
  });

  auctionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      sendToAuction(btn.value);
      initItemsPage(artistName);
    });
  });
}
