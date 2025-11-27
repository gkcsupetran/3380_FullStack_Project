export const orders = [
  {
    id: "01",
    client: "Sheldon Cooper",
    serviceType: "Cargo Transport",
    driver: "Rachel Green",
    vehicle: "Truck", 
    status: "In Progress",
    route: "North",
    cargoWeight: "10kg",
    cost: 550.00,
    taxRate: 0.05
  },
  {
    id: "02",
    client: "Raj Koothrappali",
    serviceType: "Vehicle Transport",
    driver: "Monica Geller",
    vehicle: "Flatbed", 
    status: "In Progress",
    route: "South",
    cargoWeight: "8kg",
    cost: 420.00,
    taxRate: 0.05
  },
  {
    id: "03",
    client: "Leonard Hofstadter",
    serviceType: "Cargo Transport",
    driver: "Phoebe Buffay",
    vehicle: "Truck", 
    status: "In Progress",
    route: "East",
    cargoWeight: "15kg",
    cost: 600.00,
    taxRate: 0.05
  },
  {
    id: "04",
    client: "Howard Wolowitz",
    serviceType: "Vehicle Transport",
    driver: "Joey Tribbiani",
    vehicle: "Flatbed", 
    status: "In Progress",
    route: "West",
    cargoWeight: "5kg",
    cost: 280.00,
    taxRate: 0.05
  },
  {
    id: "05",
    client: "Stuart Bloom",
    serviceType: "Cargo Transport",
    driver: "Chandler Bing",
    vehicle: "Truck", 
    status: "In Progress",
    route: "South-East",
    cargoWeight: "4kg",
    cost: 310.00,
    taxRate: 0.05
  }
];

export function getOrders() {
  return orders;
}
