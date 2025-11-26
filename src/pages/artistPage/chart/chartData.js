import { getPublishedItems } from "../../../../script.js";

const publishedItems = getPublishedItems();

export function renderChartData(artist, dates) {
  const artistPublishedArt = publishedItems.filter(
    (item) => item.artist.toLowerCase() === artist.toLowerCase()
  );

  const salesByDateObj = {};

  artistPublishedArt.forEach((item) => {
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
