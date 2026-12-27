// Read examples for the samples
db.orders.findOne(
  { _id: 75012, customerId: 205 },
  { _id: 0, status: 1, totalKzt: 1 }
);
db.restaurants.findOne(
  { _id: 41 },
  { _id: 0, name: 1, menu: 1 }
);
// Call checkoutExample() once to add order 75013.
function checkoutExample() {
db.orders.insertOne(
  {
    _id: 75013, restaurantId: 41, customerId: 205,
    placedAt: ISODate("2026-12-15T12:35:00Z"), status: "placed",
    address: "12 Turan Avenue, Astana", feeKzt: 600, totalKzt: 5850,
    lines: [
      {itemId: 7, name: "Beef lagman", priceKzt: 2400, qty: 2},
      {itemId: 8, name: "Black tea", priceKzt: 450, qty: 1}
    ]
  },
  { writeConcern: { w: "majority" } }
);
}
