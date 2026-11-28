const express = require('express');
const app = express();

app.set('json spaces' , 2);

function comparePrices(hotel) {
  return [
    { source: "Site A", price: 5000, rating: 4.2 },
    { source: "Site B", price: 4200, rating: 4.0 },
    { source: "Site C", price: 3000, rating: 2.5 }
  ];
}

app.get('/compare', (req, res) => {
  const hotel = req.query.hotel;

  if (!hotel) {
    return res.json({ error: "Please give a hotel name" });
  }

  const all = comparePrices(hotel);

  // 1. Find the cheapest (copy the list first, so the original stays as it is)
  const byPrice = [...all].sort((a, b) => a.price - b.price);
  const cheapest = byPrice[0];

  // 2. Give every site a deal score
  all.forEach(item => {
    item.dealScore = Math.round((item.rating / item.price) * 1000 * 100) / 100;
  });

  // 3. Sort from best deal to worst deal (highest score first)
  all.sort((a, b) => b.dealScore - a.dealScore);

  res.json({
    hotel: hotel,
    bestDeal: all[0],
    cheapest: cheapest,
    all: all
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});