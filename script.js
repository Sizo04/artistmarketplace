import { initArtistPage } from "./src/pages/artistPage/artistPage.js";
import { populateArtistsOptions } from "./src/pages/landingPage/landingPage.js";
import { initVisitorListing } from "./src/pages/visitorPage/visitorPage.js";

export let artistName = "";

const selectedArtist = document.querySelector("#artist");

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
      break;
    case "visitor":
      initVisitorListing();
    case "artistPage":
      artistName = selectedArtist.value;

      initArtistPage();
    default:
      break;
  }
}

window.addEventListener("hashchange", handleRouting);
window.addEventListener("load", handleRouting);
