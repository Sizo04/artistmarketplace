import { items } from "../../../data/data.js";

const visitorContiner = document.querySelector("#visitorCards");

function renderCards({ image, title, artist, price, description }) {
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

export function initVisitorListing() {
  const publishedItems = items.filter((item) => item.isPublished);
  visitorContiner.innerHTML = "";
  publishedItems.forEach(renderCards);
}
