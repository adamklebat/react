# 🏨 Hotel Booking App - React + Vite

A beginner-friendly hotel booking website built with React and Vite. Search for hotels by country, budget, number of nights, and number of beds. Perfect for learning React fundamentals!

## 📚 Project Overview

This is a simple hotel booking app similar to Booking.com but with a focus on **clean, understandable code** for beginners. No complicated patterns - just React basics!

### What the app does:
- 🔍 **Search hotels** by country, budget, and requirements
- 💰 **Filter results** based on total price (pricePerNight × nights)
- 📊 **Sort hotels** by price or rating
- 🎨 **Modern UI** with responsive design
- ⭐ **Hotel cards** showing images, ratings, and pricing

---

## 📁 Project Structure

```
src/
 ├── components/
 │    ├── Navbar.jsx          # Navigation bar at top of every page
 │    ├── SearchForm.jsx      # Form for user input (country, budget, nights, beds)
 │    ├── HotelCard.jsx       # Single hotel card component
 │    └── HotelList.jsx       # List of hotels with filtering & sorting
 │
 ├── Pages/
 │    ├── Home.jsx            # Welcome/landing page
 │    ├── SearchPage.jsx      # Main hotel search page
 │    └── TimelineView.jsx    # Trip planning page (placeholder)
 │
 ├── data/
 │    └── hotels.js           # Mock hotel data (like a database)
 │
 ├── App.jsx                  # Main app component with routing
 ├── main.jsx                 # Entry point
 ├── App.css                  # App styling
 └── index.css                # Global styles
```

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

### 2. Installation

```bash
# Navigate to project folder
cd Mid_Project

# Install dependencies
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser 🎉

### 4. Build for Production

```bash
npm run build
```

---

## 📖 How It Works - Beginner Explanation

### 1. **State Management** (`useState`)

The app uses React's `useState` hook to remember what the user is searching for:

```jsx
// SearchPage.jsx
const [searchData, setSearchData] = useState({
  country: '',      // User selected country
  budget: 10000,    // User's max budget
  nights: 1,        // How many nights
  beds: ''          // How many beds needed
});
```

When user changes any search field, `setSearchData` updates the state, and the page re-renders with new results!

### 2. **Filtering Logic** (The most important part!)

In `HotelList.jsx`, we filter hotels based on user input:

```jsx
const filteredHotels = hotels.filter(hotel => {
  // Step 1: Check if country matches
  if (searchData.country && hotel.country !== searchData.country) {
    return false;  // Skip this hotel
  }

  // Step 2: Check if beds match
  if (searchData.beds && hotel.beds < searchData.beds) {
    return false;  // Skip this hotel
  }

  // Step 3: Calculate total price
  const totalPrice = hotel.pricePerNight * searchData.nights;

  // Step 4: Check if within budget
  if (searchData.budget && totalPrice > searchData.budget) {
    return false;  // Skip this hotel
  }

  // If all checks pass, include this hotel!
  return true;
});
```

### 3. **Props** (Passing data between components)

Components communicate using **props**:

```jsx
// Parent component passes data to child
<HotelCard 
  hotel={hotel}                              // Passing hotel data
  nights={searchData.nights}                 // Passing number of nights
  totalPrice={hotel.pricePerNight * nights}  // Passing calculated price
/>

// Child component receives it
export default function HotelCard({ hotel, nights, totalPrice }) {
  // Now we can use these props!
}
```

---

## 🎯 Component Guide

### **Navbar.jsx**
- Navigation links to Home, Search Hotels, and My Trip
- Sticky positioning (stays at top when scrolling)

### **SearchForm.jsx**
- Input fields for: Country, Budget, Nights, Beds
- Updates parent state as user types
- Dynamically lists all available countries

### **HotelCard.jsx**
- Displays one hotel with:
  - Image
  - Name and description
  - Location and beds info
  - Price breakdown
  - Ratings
  - "Book Now" button

### **HotelList.jsx**
- Contains ALL the filtering logic ⭐
- Sorts hotels by price or rating
- Shows "No results" message if nothing matches
- Maps through hotels and renders HotelCard for each

### **SearchPage.jsx**
- Main page where searching happens
- Manages search state
- Combines SearchForm and HotelList

---

## 📊 Mock Hotel Data Structure

Each hotel in `data/hotels.js` has this structure:

```javascript
{
  id: 1,                    // Unique ID
  name: "Sea View Hotel",   // Hotel name
  country: "Turkey",        // Country location
  pricePerNight: 120,       // Price in dollars per night
  beds: 2,                  // Number of beds
  image: "URL here",        // Image URL
  rating: 4.5,              // Customer rating
  description: "..."        // Short description
}
```

The app comes with **10 sample hotels** in Turkey, Spain, Switzerland, France, and Egypt.

---

## 🎨 Styling

### Colors Used
- **Primary**: Purple gradient (#667eea → #764ba2)
- **Text**: Dark gray (#333) and light gray (#666)
- **Background**: Light blue-gray (#f5f7fa)

### Responsive Design
- ✅ Works on desktop, tablet, and mobile
- ✅ Grid layout adapts to screen size
- ✅ Touch-friendly buttons

---

## 🔑 Key React Concepts Used

- ✅ **Functional Components** - All components are functions
- ✅ **useState** - Managing search state
- ✅ **Props** - Passing data between components
- ✅ **Array methods** - `.filter()`, `.map()`, `.sort()`
- ✅ **Conditional rendering** - Show/hide based on conditions
- ✅ **React Router** - Multiple pages/routes

---

## 🚦 Filtering Workflow (Step-by-Step)

1. User enters search criteria → State updates
2. HotelList receives new search state as prop
3. `.filter()` checks each hotel against criteria
4. Matching hotels pass through, others are skipped
5. `.map()` renders a HotelCard for each match
6. If no matches, show "No results" message

---

## 💡 How to Extend This App

### Add a new feature:

1. **Add price range slider**
   - Add min/max price to state
   - Update filter logic to check price range

2. **Add rating filter**
   - Add min rating to state
   - Filter: `hotel.rating >= minRating`

3. **Save favorites**
   - Create favorites state array
   - Add button to HotelCard to add/remove

4. **Dark mode toggle**
   - Create dark mode state
   - Apply different CSS classes based on state

---

## 📝 Code Comments

The entire codebase is **heavily commented** for beginners to understand:
- What each component does
- Why we use props
- How filtering works
- CSS sections explained

Just look for `//` comments throughout the code!

---

## 🐛 Common Questions

**Q: Where's the backend/database?**
A: This is frontend-only! Hotel data is in `data/hotels.js`. In a real app, this would come from a server.

**Q: How do I add more hotels?**
A: Edit `src/data/hotels.js` and add more objects to the array.

**Q: How does the total price calculation work?**
A: `totalPrice = pricePerNight × numberOfNights`

**Q: Why use useState instead of regular variables?**
A: React needs `useState` to know when to update the page. Regular variables won't trigger re-renders.

---

## 📦 Dependencies

- **react**: UI library
- **react-dom**: Renders React to browser
- **react-router-dom**: Handle multiple pages
- **vite**: Super fast build tool

---

## 🎓 Learning Resources

- [React Official Docs](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [React Router Guide](https://reactrouter.com)
- [JavaScript Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)

---

## 📄 License

This project is open source and free to use for learning purposes.

---

**Happy coding! 🚀 This is a great project to learn React fundamentals!**
