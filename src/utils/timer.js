import { getStoredItems } from "../../script.js";

let timerEnd = null;
let timerInterval = null;

export function startTimer(durationInSeconds) {
  timerEnd = Date.now() + durationInSeconds * 1000;

  if (timerInterval) clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    const timeLeft = getTimeLeft();

    localStorage.setItem("auctionTimeLeft", timeLeft);

    if (timeLeft === 0) {
      const items = getStoredItems();
      const itemOnAuction = items.find((item) => item.isAuctioning);
      const bids = document.querySelectorAll(".bid");
      const lastBid = bids[bids.length - 1];

      itemOnAuction.priceSold = +lastBid.textContent;
      itemOnAuction.dateSold = new Date().toISOString();

      itemOnAuction.isAuctioning = false;

      localStorage.setItem("items", JSON.stringify(items));
      localStorage.removeItem("auctionTimeLeft");

      clearInterval(timerInterval);
      timerInterval = null;
    }
  }, 1000);
}

export function getTimeLeft() {
  if (!timerEnd) return 0;
  return Math.max(0, Math.round((timerEnd - Date.now()) / 1000));
}
