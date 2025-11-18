import { artistName } from "../../../script.js";
import { publishedItems } from "../visitorPage/visitorPage.js";
import { initChart } from "./chart/chart.js";

const selectedArtistName = document.querySelector("#artistName");
const soldItems = document.querySelector("#soldItems");
const totalIncome = document.querySelector("#totalIncome");
const currentAuctionListPrice = document.querySelector("#auctionedItemsPrice");

export function initArtistPage() {
  const artistObject = publishedItems.filter(
    (item) => item.artist.toLowerCase() === artistName?.toLowerCase()
  );
  selectedArtistName.textContent = artistName;

  const totalItems = artistObject.length;
  const sold = artistObject.filter((item) => item.dateSold).length;
  soldItems.textContent = `${sold} / ${totalItems}`;

  let income = 0;
  artistObject.forEach((item) => {
    income += item.priceSold;
  });
  totalIncome.textContent = income ? `$${income}` : "$0";

  let liveAuctionPrice = 0;
  const auctioningItem = artistObject.filter((item) => item.isAuctioning);
  auctioningItem.forEach((item) => {
    liveAuctionPrice += item.price;
  });
  currentAuctionListPrice.textContent = `$${liveAuctionPrice}`;

  initChart();
}
