// field: [name, label, type, options]. A string option means "names from that collection".
const person = [["name", "Name"], ["email", "Email", "email"], ["phone", "Phone", "tel"]];
export const entities = {
  vendors: { title: "Vendors", fields: [...person, ["city", "City"]] },
  buyers: { title: "Buyers", fields: [...person, ["address", "Address", "textarea"]] },
  products: { title: "Products", filter: "category", fields: [["name", "Name"], ["category", "Category", "select", "categories"], ["price", "Price (Rs)", "number"], ["stock", "Stock", "number"], ["image", "Image", "image"]] },
  categories: { title: "Categories", fields: [["name", "Name"]] },
  shipping: { title: "Shipping methods", fields: [["name", "Method"], ["charge", "Charge (Rs)", "number"], ["delivery", "Delivery option", "select", ["Same day", "1-2 days", "3-5 days", "Store pickup"]]] },
  orders: { title: "Orders", filter: "status", fields: [["buyer", "Buyer", "select", "buyers"], ["items", "Items", "textarea"], ["total", "Total (Rs)", "number"], ["shipping", "Shipping", "select", "shipping"], ["status", "Status", "select", ["Pending", "Shipped", "Delivered", "Cancelled"]]] },
  payments: { title: "Payments", filter: "status", fields: [["buyer", "Buyer", "select", "buyers"], ["amount", "Amount (Rs)", "number"], ["method", "Method", "select", ["Cash on delivery", "Card", "Bank transfer"]], ["status", "Status", "select", ["Pending", "Paid", "Refunded"]]] },
  reviews: { title: "Reviews", filter: "rating", fields: [["product", "Product", "select", "products"], ["buyer", "Buyer", "select", "buyers"], ["rating", "Rating (1-5)", "number"], ["comment", "Comment", "textarea"]] },
};
