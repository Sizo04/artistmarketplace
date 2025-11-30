import { itemTypes } from "../../../../data/data.js";
import { populateArtistsOptions } from "../../landingPage/landingPage.js";
import { renderCards } from "../visitorPage.js";

let typeFilter = document.querySelector("#typeFilter");

const defaultFilterValue = document.createElement("option");
defaultFilterValue.textContent = "All";
defaultFilterValue.value = "";

typeFilter.appendChild(defaultFilterValue);

export function handleMenu(
  container,
  settingsButton,
  settingsMenu,
  publishedItems
) {
  itemTypes.forEach((type) => {
    const option = document.createElement("option");
    option.textContent = type;
    option.value = type;
    typeFilter.append(option);
  });

  settingsButton.addEventListener("click", (e) => {
    if (e.target.src === "http://127.0.0.1:5500/images/Settings-button.png") {
      settingsMenu.style.display = "flex";
      populateArtistsOptions("artistFilter");
      container.innerHTML = "";
      e.target.src = "http://127.0.0.1:5500/images/submit-button.png";
    } else {
      settingsMenu.style.display = "none";

      const title = document.querySelector("#titleFilter").value;
      const artist = document.querySelector("#artistFilter").value;
      const priceMin = document.querySelector("#minPrice").value;
      const priceMax = document.querySelector("#maxPrice").value;
      const type = document.querySelector("#typeFilter").value;

      const filteredItems = publishedItems.filter(
        (item) =>
          (title
            ? item.title.toLowerCase().includes(title.toLowerCase())
            : true) &&
          (artist
            ? item.artist.toLowerCase() === artist.toLowerCase()
            : true) &&
          (priceMin ? item.price >= priceMin : true) &&
          (priceMax ? item.price < priceMax : true) &&
          (type ? item.type === type : true)
      );

      filteredItems.forEach(renderCards);

      e.target.src = "http://127.0.0.1:5500/images/Settings-button.png";
    }
  });
}
