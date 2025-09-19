import type { Customer,Discount, Ledger,Order, Product, Shipment, SummaryCard, Tax } from "./Interfaces";


export const customers: Customer[] = [
  { name: "Mounika", email: "mounika@gmail.com", country: "India" },
  { name: "Harsha Vardhan", email: "harsha.vardhan@gmail.com", country: "India" },
  { name: "Haneef", email: "haneef@gmail.com", country: "UAE" },
  { name: "Sandeep", email: "sandeep@gmail.com", country: "India" },
  { name: "Leela", email: "leela@gmail.com", country: "India" },
  { name: "Kumar", email: "kumar@gmail.com", country: "India" },
  { name: "Bhagya", email: "bhagya@gmail.com", country: "India" },
  { name: "Anusha", email: "anusha@gmail.com", country: "India" },
  { name: "Swapana", email: "swapana@gmail.com", country: "Bangladesh" },
  { name: "Rajesh", email: "rajesh@gmail.com", country: "India" },
  { name: "Priya", email: "priya@gmail.com", country: "India" },
  { name: "Amit", email: "amit@gmail.com", country: "India" },
  { name: "Gupta", email: "gupta@gmail.com", country: "India" },
  { name: "Rohit", email: "rohit@gmail.com", country: "India" },
  { name: " Jyothi", email: "jyothi@gmail.com", country: "India" },
  { name: "Vikram", email: "vikram@gmail.com", country: "India" },
  { name: "Ramana", email: "ramana@gmail.com", country: "India" },
  { name: "Raju", email: "raju@gmail.com", country: "India" },
  { name: "Rakesh", email: "rakesh@gmail.com", country: "India" },
  { name: "Divya", email: "divya@gmail.com", country: "India" },
  ];


  export const orders: Order[] = [
    { id: "1001", customer: "John Doe", amount: "$250", status: "Shipped" },
    { id: "1002", customer: "Jane Smith", amount: "$120", status: "Pending" },
    { id: "1003", customer: "Alice Johnson", amount: "$320", status: "Delivered" },
    { id: "1004", customer: "Bob Brown", amount: "$540", status: "Cancelled" },
    { id: "1005", customer: "Charlie Lee", amount: "$100", status: "Shipped" },
    { id: "1006", customer: "Diana Prince", amount: "$180", status: "Pending" },
    { id: "1007", customer: "Ethan Hunt", amount: "$220", status: "Delivered" },
    { id: "1008", customer: "Fiona Glenanne", amount: "$260", status: "Shipped" },
    { id: "1009", customer: "George Martin", amount: "$310", status: "Shipped" },
    { id: "1010", customer: "Helen Parr", amount: "$190", status: "Pending" },
    { id: "1011", customer: "Ivan Vanko", amount: "$400", status: "Delivered" },
    { id: "1012", customer: "Jack Reacher", amount: "$175", status: "Shipped" },
    { id: "1013", customer: "Karen Page", amount: "$210", status: "Pending" },
    { id: "1014", customer: "Leo Messi", amount: "$600", status: "Delivered" },
    { id: "1015", customer: "Monica Geller", amount: "$150", status: "Cancelled" },
    { id: "1016", customer: "Nathan Drake", amount: "$230", status: "Shipped" },
    { id: "1017", customer: "Olivia Pope", amount: "$310", status: "Delivered" },
    { id: "1018", customer: "Peter Parker", amount: "$280", status: "Shipped" },
    { id: "1019", customer: "Quinn Fabray", amount: "$90", status: "Pending" },
    { id: "1020", customer: "Rachel Green", amount: "$340", status: "Delivered" },
  ];


export const discounts: Discount[] = [
    { id: "D001", title: "New Year Sale", details: "30% off on all items." },
  { id: "D002", title: "Summer Offer", details: "15% discount storewide." },
  { id: "D003", title: "Festive Special", details: "Buy 1 Get 1 Free." },
  { id: "D004", title: "Clearance Sale", details: "Up to 50% off on electronics." },
  { id: "D005", title: "Weekend Deal", details: "Flat 20% off on orders above $200." },
  { id: "D006", title: "Student Discount", details: "Extra 10% off with valid student ID." },
  { id: "D007", title: "Flash Sale", details: "Limited time 40% discount on gadgets." },
  { id: "D008", title: "Holiday Offer", details: "25% off during the holiday season." },
  { id: "D009", title: "Midnight Madness", details: "Special 35% off between 12 AM - 2 AM." },
  { id: "D010", title: "Referral Bonus", details: "Get $15 off when you refer a friend." },
  { id: "D011", title: "First Order Discount", details: "Flat 20% off on your first purchase." },
  { id: "D012", title: "Loyalty Reward", details: "Exclusive 10% off for repeat customers." },
  { id: "D013", title: "Black Friday Sale", details: "Massive 60% discount sitewide." },
  { id: "D014", title: "Cyber Monday Deal", details: "45% off on selected electronics." },
  { id: "D015", title: "Free Shipping Offer", details: "Enjoy free shipping on orders above $50." },
  { id: "D016", title: "Valentine’s Day Special", details: "Buy gifts and get 25% off." },
  { id: "D017", title: "Back to School", details: "20% off on all stationery and backpacks." },
  { id: "D018", title: "Anniversary Offer", details: "Celebrate with 30% off storewide." },
  { id: "D019", title: "Weekend Flash", details: "Extra 15% discount on checkout." },
  { id: "D020", title: "Spring Sale", details: "Save up to 35% on selected items." },
  { id: "D021", title: "Mega Cart Discount", details: "Flat $50 off on orders above $500." },
  ];

export const ledgers: Ledger[] = [
    { date: "2025-09-01", description: "Sale Income", amount: "$2000" },
    { date: "2025-09-05", description: "Purchase Supplies", amount: "-$500" },
    { date: "2025-09-10", description: "Service Revenue", amount: "$750" },
    { date: "2025-09-12", description: "Office Rent", amount: "-$1200" },
    { date: "2025-09-15", description: "Utility Bill", amount: "-$300" },
    { date: "2025-09-18", description: "Online Sales", amount: "$1800" },
    { date: "2025-09-20", description: "Employee Salary", amount: "-$2500" },
    { date: "2025-09-22", description: "Consulting Revenue", amount: "$950" },
    { date: "2025-09-24", description: "Equipment Purchase", amount: "-$800" },
    { date: "2025-09-26", description: "Freelance Income", amount: "$600" },
    { date: "2025-09-28", description: "Insurance Premium", amount: "-$400" },
    { date: "2025-09-29", description: "Service Contract", amount: "$1200" },
    { date: "2025-09-30", description: "Travel Expenses", amount: "-$350" },
    { date: "2025-10-02", description: "Software Subscription", amount: "-$200" },
    { date: "2025-10-04", description: "Training Income", amount: "$500" },
    { date: "2025-10-05", description: "Advertising Expense", amount: "-$600" },
    { date: "2025-10-07", description: "Product Sales", amount: "$2200" },
    { date: "2025-10-09", description: "Office Maintenance", amount: "-$450" },
    { date: "2025-10-10", description: "Commission Income", amount: "$700" },
    { date: "2025-10-12", description: "Client Refund", amount: "-$300" },
  ];
  export const products: Product[] = [
   { id: "P001", name: "Laptop", price: "$1200", stock: 10 },
  { id: "P002", name: "Smartphone", price: "$800", stock: 25 },
  { id: "P003", name: "Headphones", price: "$150", stock: 50 },
  { id: "P004", name: "Smartwatch", price: "$300", stock: 30 },
  { id: "P005", name: "Tablet", price: "$600", stock: 15 },
  { id: "P006", name: "Gaming Console", price: "$500", stock: 20 },
  { id: "P007", name: "Bluetooth Speaker", price: "$120", stock: 40 },
  { id: "P008", name: "Camera", price: "$950", stock: 12 },
  { id: "P009", name: "Drone", price: "$1500", stock: 8 },
  { id: "P010", name: "Wireless Mouse", price: "$50", stock: 100 },
  { id: "P011", name: "Mechanical Keyboard", price: "$180", stock: 60 },
  { id: "P012", name: "External SSD", price: "$250", stock: 35 },
  { id: "P013", name: "Router", price: "$130", stock: 45 },
  { id: "P014", name: "Smart TV", price: "$1000", stock: 18 },
  { id: "P015", name: "Projector", price: "$700", stock: 22 },
  { id: "P016", name: "VR Headset", price: "$400", stock: 14 },
  { id: "P017", name: "Desktop PC", price: "$1500", stock: 9 },
  { id: "P018", name: "Fitness Tracker", price: "$90", stock: 70 },
  { id: "P019", name: "Microwave Oven", price: "$350", stock: 16 },
  { id: "P020", name: "Air Conditioner", price: "$1200", stock: 11 },
  ];

  export  const taxes: Tax[] = [
  { year: "2025", quarter: "Q1", amount: "$1200" },
  { year: "2025", quarter: "Q2", amount: "$1500" },
  { year: "2025", quarter: "Q3", amount: "$1300" },
  { year: "2025", quarter: "Q4", amount: "$1600" },
  { year: "2026", quarter: "Q1", amount: "$1400" },
  { year: "2026", quarter: "Q2", amount: "$1550" },
  { year: "2026", quarter: "Q3", amount: "$1700" },
  { year: "2026", quarter: "Q4", amount: "$1800" },
  { year: "2027", quarter: "Q1", amount: "$1650" },
  { year: "2027", quarter: "Q2", amount: "$1750" },
  { year: "2027", quarter: "Q3", amount: "$1900" },
  { year: "2027", quarter: "Q4", amount: "$2100" },
  { year: "2028", quarter: "Q1", amount: "$2000" },
  { year: "2028", quarter: "Q2", amount: "$2200" },
  { year: "2028", quarter: "Q3", amount: "$2400" },
  { year: "2028", quarter: "Q4", amount: "$2600" },
  { year: "2029", quarter: "Q1", amount: "$2500" },
  { year: "2029", quarter: "Q2", amount: "$2700" },

  ];

  export const shipments: Shipment[] = [
    { id: "S001", orderId: "1001", status: "In Transit", eta: "2 days" },
  { id: "S002", orderId: "1002", status: "Out for Delivery", eta: "Today" },
  { id: "S003", orderId: "1003", status: "Delivered", eta: "-" },
  { id: "S004", orderId: "1004", status: "Pending Pickup", eta: "3 days" },
  { id: "S005", orderId: "1005", status: "In Transit", eta: "5 days" },
  { id: "S006", orderId: "1006", status: "Delayed", eta: "7 days" },
  { id: "S007", orderId: "1007", status: "Out for Delivery", eta: "Tomorrow" },
  { id: "S008", orderId: "1008", status: "Delivered", eta: "-" },
  { id: "S009", orderId: "1009", status: "In Transit", eta: "1 day" },
  { id: "S010", orderId: "1010", status: "Cancelled", eta: "-" },
  ];

  export const summaryCards: SummaryCard[] = [
    { title: "Total Customers", value: "1200", change: "+12%" },
    { title: "Total Revenue", value: "$45K", change: "+8%" },
    { title: "Total Orders", value: "850", change: "-3%" },
    { title: "Total Returns", value: "30", change: "+5%" },
  ];

  export const barData = [
    { name: "Jan", revenue: 4000, margin: 2400 },
    { name: "Feb", revenue: 3000, margin: 1398 },
    { name: "Mar", revenue: 5000, margin: 2210 },
  ];
  export const pieData = [
    { name: "Electronics", value: 400 },
    { name: "Clothing", value: 300 },
    { name: "Food", value: 300 },
  ];
  export const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];