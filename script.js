import { initArtistPage } from "./src/pages/artistPage/artistPage.js";
import { handleAddItemMenu } from "./src/pages/itemsPage/addItem.js";
import { initItemsPage } from "./src/pages/itemsPage/itemsPage.js";
import { populateArtistsOptions } from "./src/pages/landingPage/landingPage.js";
import { initVisitorListing } from "./src/pages/visitorPage/visitorPage.js";
import { items } from "./data/data.js";

export let artistName = "";

export const selectedArtist = document.querySelector("#artist");
const artistNameInNav = document.querySelectorAll(".artist-name");

function populateArtistName() {
  artistNameInNav.forEach((tag) => {
    tag.textContent = artistName;
  });
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".menuBtn");
  if (!btn) return;

  const section = btn.closest(".page");
  const menu = section.querySelector(".hamburger-menu");

  menu.classList.toggle("hidden");
});

function handleRouting() {
  const hash = location.hash ? location.hash.slice(1) : "landing";

  const pages = document.querySelectorAll(".page");
  pages.forEach((page) => {
    if (page.id === hash) {
      page.style.display = "block";
    } else {
      page.style.display = "none";
    }
  });

  switch (hash) {
    case "landing":
      populateArtistsOptions("artist");
      localStorage.setItem("items", JSON.stringify(items));
      break;
    case "visitor":
      initVisitorListing();
      break;
    case "artistPage":
      artistName = selectedArtist.value;
      populateArtistName();
      initArtistPage();
      break;
    case "itemsPage":
      initItemsPage(artistName);
      handleAddItemMenu();
    default:
      break;
  }
}

window.addEventListener("hashchange", handleRouting);
window.addEventListener("load", handleRouting);
