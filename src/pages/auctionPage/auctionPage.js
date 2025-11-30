import { getStoredItems } from "../../../script.js";
import { getBid } from "../../utils/getBid.js";
import { getTimeLeft, startTimer } from "../../utils/timer.js";

const auctionItemContainer = document.querySelector("#auctioningItem");
let auctionTimeLeft = document.querySelector("#timeLeft");
const bidBtn = document.querySelector("#bidBtn");
const bidAmountInput = document.querySelector("#bidAmount");
const results = document.querySelector("#results");

let lastPrice;

function handleBid() {
  if (bidAmountInput.value <= lastPrice) {
    alert(`You must bid more than ${lastPrice}`);
    return;
  }
  const bidAmount = +bidAmountInput.value;

  startTimer(120);
  bidBtn.removeEventListener("click", handleBid);
  bidAmountInput.value = "";

  const li = document.createElement("li");
  const liName = document.createElement("li");
  li.classList.add("my-bid");
  liName.classList.add("my-bid");
  li.classList.add("bid");
  li.textContent = bidAmount;
  liName.textContent = "My Bid";
  results.appendChild(liName);

  results.appendChild(li);

  function handleBidSuccess(data) {
    console.log(data);

    if (data.bidAmount) {
      const li = document.createElement("li");
      const liName = document.createElement("li");
      li.classList.add("bid");
      liName.classList.add("bid");
      li.textContent = data.bidAmount;
      liName.textContent = "Other's Bid";
      results.appendChild(liName);

      results.appendChild(li);

      lastPrice = data.bidAmount;
      bidBtn.addEventListener("click", handleBid);
    }
  }

  const payload = new FormData();
  payload.append("amount", bidAmount);
  getBid(payload, handleBidSuccess);
}

function updateTimerDisplay() {
  const secondsLeft = getTimeLeft();
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  auctionTimeLeft.textContent = `Time left to bid: ${minutes}:${seconds}`;

  localStorage.setItem("auctionTimeLeft", secondsLeft);

  if (secondsLeft > 0) {
    requestAnimationFrame(updateTimerDisplay);
  }
}

const savedTime = localStorage.getItem("auctionTimeLeft");
if (savedTime) {
  startTimer(Number(savedTime));
} else {
  startTimer(120);
}

export function initAuctionPage() {
  const items = getStoredItems();

  const auctioningItem = items.find((item) => item.isAuctioning);
  if (!auctioningItem) {
    auctionItemContainer.innerHTML = `<p>No Item on auction</p>`;
    bidBtn.style.display = "none";
    bidAmountInput.style.display = "none";
    return;
  }

  bidBtn.style.display = "block";
  bidAmountInput.style.display = "block";

  auctionItemContainer.innerHTML = `
            <div class="card-text">
            <img src=${auctioningItem.image} alt="">

              <div class="title">
                <h2 class="artist-name">${auctioningItem.artist}</h2>
                
              </div>
              <div class="description">
                <h3>${auctioningItem.title}</h3>
                <p>
                  ${auctioningItem.description}
                </p>
    `;

  updateTimerDisplay();

  lastPrice = auctioningItem.price / 2;
  bidBtn.addEventListener("click", handleBid);
}
