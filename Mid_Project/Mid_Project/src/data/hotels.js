// بيانات الفنادق - قائمة بجميع الفنادق المتاحة
export const hotelsData = [
  {
    id: 1,
    name: "Sea View Hotel",
    country: "Turkey",
    pricePerNight: 120,
    beds: 2,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
    rating: 4.5,
    description: "Beautiful beachfront hotel with amazing sunset views"
  },
  {
    id: 2,
    name: "Mountain Resort",
    country: "Switzerland",
    pricePerNight: 250,
    beds: 2,
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop",
    rating: 4.8,
    description: "Luxury mountain retreat with spa facilities"
  },
  {
    id: 3,
    name: "Budget Inn",
    country: "Turkey",
    pricePerNight: 50,
    beds: 1,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
    rating: 4.0,
    description: "Affordable and comfortable budget hotel"
  },
  {
    id: 4,
    name: "City Center Hotel",
    country: "Spain",
    pricePerNight: 180,
    beds: 2,
    image: "https://images.unsplash.com/photo-1551632786-fd91c2029cc7?w=400&h=300&fit=crop",
    rating: 4.3,
    description: "Modern hotel in the heart of the city"
  },
  {
    id: 5,
    name: "Cozy Apartment",
    country: "France",
    pricePerNight: 95,
    beds: 1,
    image: "https://images.unsplash.com/photo-1622521335788-9e0a2f6f8ee9?w=400&h=300&fit=crop",
    rating: 4.6,
    description: "Charming Parisian apartment near Eiffel Tower"
  },
  {
    id: 6,
    name: "Luxury Palace",
    country: "Egypt",
    pricePerNight: 300,
    beds: 3,
    image: "https://images.unsplash.com/photo-1571896349842-b48bbc482e84?w=400&h=300&fit=crop",
    rating: 4.9,
    description: "Five-star luxury hotel with all amenities"
  },
  {
    id: 7,
    name: "Beach House",
    country: "Turkey",
    pricePerNight: 150,
    beds: 2,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop",
    rating: 4.4,
    description: "Private beach house with direct sea access"
  },
  {
    id: 8,
    name: "Desert Lodge",
    country: "Egypt",
    pricePerNight: 200,
    beds: 2,
    image: "https://images.unsplash.com/photo-1540932239986-310128078e6f?w=400&h=300&fit=crop",
    rating: 4.7,
    description: "Exotic desert retreat with unique views"
  },
  {
    id: 9,
    name: "Lakeside Cottage",
    country: "Switzerland",
    pricePerNight: 220,
    beds: 2,
    image: "https://images.unsplash.com/photo-1570129477492-45ac003d2e2d?w=400&h=300&fit=crop",
    rating: 4.5,
    description: "Peaceful lakeside cottage perfect for relaxation"
  },
  {
    id: 10,
    name: "Historic Inn",
    country: "Spain",
    pricePerNight: 140,
    beds: 1,
    image: "https://images.unsplash.com/photo-1564540570597-1226a00b9c36?w=400&h=300&fit=crop",
    rating: 4.2,
    description: "Charming historic hotel in Barcelona"
  }
];

// قائمة بجميع الدول المتاحة
export const countries = [...new Set(hotelsData.map(hotel => hotel.country))];
