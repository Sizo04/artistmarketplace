import { getStoredItems } from "../../../../script.js";

const storedItems = getStoredItems();

export function renderChartData(artist, dates) {
  const artistArt = storedItems.filter(
    (item) => item.artist.toLowerCase() === artist.toLowerCase()
  );

  const salesByDateObj = {};

  artistArt.forEach((item) => {
    if (item.dateSold) {
      const formattedDate = item.dateSold.split("T")[0];
      const [year, month, day] = formattedDate.split("-");
      const formattedDate2 = `${day}-${month}-${year}`;
      salesByDateObj[formattedDate2] = item.priceSold;
    }
  });

  const salesByDates = dates.map((date) => salesByDateObj[date] || 0);
  return salesByDates;
}
