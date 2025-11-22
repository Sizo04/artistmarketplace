import { ENDPOINTS } from "../../endpoints/endpoints.js";

export function populateArtistsOptions(selector) {
  const artistsSelect = document.querySelector(`#${selector}`);

  if (artistsSelect.innerHTML != "") return;

  const defaultFilterValue = document.createElement("option");
  defaultFilterValue.textContent = "All";
  defaultFilterValue.value = "";

  if (selector === "artistFilter") {
    artistsSelect.appendChild(defaultFilterValue);
  }

  fetch(ENDPOINTS.USERS)
    .then((res) => res.json())
    .then((data) => {
      const artistNames = data.map((aName) => aName.name);
      artistNames.forEach((artist) => {
        const option = document.createElement("option");
        option.value = artist;
        option.textContent = artist;
        artistsSelect.appendChild(option);
      });
    });
}
