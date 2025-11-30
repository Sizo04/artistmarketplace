export function isAnyItemOnAuction() {
  const storedItems = JSON.parse(localStorage.getItem("items")) || [];
  return storedItems.some((item) => item.isAuctioning);
}
