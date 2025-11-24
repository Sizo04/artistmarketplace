const addItemBtn = document.querySelector("#addItem");
const itemMenu = document.querySelector("#itemMenu");
const cancelBtn = document.querySelector("#cancelButton");

export function handleAddItemMenu() {
  addItemBtn.addEventListener("click", () => {
    itemMenu.style.display = "block";
    addItemBtn.style.display = "none";
  });
  cancelBtn.addEventListener("click", () => {
    itemMenu.style.display = "none";
    addItemBtn.style.display = "block";
  });
}
