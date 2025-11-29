import { handleActionButtons } from "./actionButtons.js";
import { handleAddItemMenu } from "./addItemMenu.js";
import { isAnyItemOnAuction } from "../../utils/checkAuction.js";

let itemsContainer = document.querySelector("#itemsContainer");

export function createItems(item) {
  const card = document.createElement("card");
  card.classList.add("art-card");

  const date = item.dateCreated;

  const formatedDate = date ? date.toString().split("T")[0] : "Not Published";
  const publishBtnText = item.isPublished ? "Unpublish" : "Publish";
  const publishBtnClass = item.isPublished ? "unpublish" : "publish";

  const auctioning = isAnyItemOnAuction();
  const isSold = item.priceSold;
  const published = item.isPublished;

  const auctionDisabled = auctioning || isSold || !published ? "disabled" : "";

  card.innerHTML = `
    <img
      src="${item.image}"
      alt="Artwork"
      class="card-image"
    />

    <div class="card-content">
      <div class="card-header">
        <div>
          <h2 class="item-title">${item.title}</h2>
          <p class="item-date">${formatedDate}</p>
        </div>
        <span class="item-price">$${item.price}</span>
      </div>

      <p class="item-description">${item.description}</p>
    </div>

    <div class="card-actions">
      <button value=${item.id} id="auctionButton" class="btn auction ${auctionDisabled}" ${auctionDisabled}>Send to Auction</button>
        <button value="${item.id}" id="publishButton" class="btn ${publishBtnClass}">
        ${publishBtnText}
      </button>
      <button  value=${item.id} id="removeButton" class="btn remove">Remove</button>
      <button  value=${item.id} id="editButton"   class="btn edit">Edit</button>
    </div>
  `;

  itemsContainer.appendChild(card);
}

export function initItemsPage(artist) {
  handleAddItemMenu();
  const savedItems = JSON.parse(localStorage.getItem("items")) || [];
  const artistItems = savedItems.filter((item) => item.artist === artist);
  itemsContainer.innerHTML = "";
  artistItems.forEach((item) => createItems(item));
  handleActionButtons();
}
