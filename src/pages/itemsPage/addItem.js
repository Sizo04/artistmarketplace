import { getStoredItems } from "../../../script.js";

export function addItem(title, description, type, price, image, artist) {
  const storedItems = getStoredItems();
  const newItem = {
    id: Date.now(),
    title,
    description,
    type,
    image,
    price: Number(price),
    artist,
    dateCreated: new Date().toISOString(),
    isPublished: true,
    isAuctioning: false,
    priceSold: null,
    dateSold: null,
  };

  storedItems.push(newItem);
  console.log(storedItems);

  localStorage.setItem("items", JSON.stringify(storedItems));
}
