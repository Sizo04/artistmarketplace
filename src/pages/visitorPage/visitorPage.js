import { items } from "../../../data/data.js";
import { handleMenu } from "./settingsFilter/settingsFilter.js";

const visitorContiner = document.querySelector("#visitorCards");
const settingsButton = document.querySelector("#settingsButton");
const settingsMenu = document.querySelector("#settingsMenu");

export const publishedItems = items.filter((item) => item.isPublished);

const salesbyDate = publishedItems.map((item) => {
  const formattedDate = item?.dateSold?.split("T")[0] || null;
  return { [formattedDate]: item.priceSold };
});

export function renderCards({ image, title, artist, price, description }) {
  const card = document.createElement("div");
  const images = document.createElement("img");
  const img = image;

  images.src = img;
  images.alt = title;
  card.classList.add("art-card");

  card.innerHTML = `
            <div class="card-text">
              <div class="title">
                <h2 class="artist-name">${artist}</h2>
                <h2>$${price}</h2>
              </div>
              <div class="description">
                <h3>${title}</h3>
                <p>
                  ${description}
                </p>
    `;
  card.appendChild(images);

  visitorContiner.append(card);
}

handleMenu(visitorContiner, settingsButton, settingsMenu, publishedItems);

export function initVisitorListing() {
  visitorContiner.innerHTML = "";
  publishedItems.forEach(renderCards);
}
