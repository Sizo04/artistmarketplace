import { getStoredItems } from "../../../script.js";

export function addItem(
  title,
  description,
  type,
  price,
  image,
  artist,
  isPublished
) {
  const storedItems = getStoredItems();
  const newItem = {
    id: Date.now(),
    title,
    description,
    type,
    image: image,
    price: Number(price),
    artist,
    dateCreated: new Date().toISOString(),
    isPublished: isPublished,
    isAuctioning: false,
    priceSold: null,
    dateSold: null,
  };

  storedItems.push(newItem);
  localStorage.setItem("items", JSON.stringify(storedItems));
}
