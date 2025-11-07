import { ENDPOINTS } from "../../endpoints/endpoints.js";

const artistsSelect = document.querySelector("#artist");

export function populateArtistsOptions() {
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
