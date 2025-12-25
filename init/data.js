const sampleListings =[
  {
    "title": "Cozy Lakeside Cabin",
    "description": "A peaceful cabin with beautiful lake views and nature trails.",
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "price": 120,
    "location": "Lake Tahoe",
    "country": "El Dorado"
  },
  {
    "title": "Parisian Rooftop Studio",
    "description": "Charming studio with views of Paris rooftops and Eiffel Tower.",
    "image": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    "price": 140,
    "location": "Paris",
    "country": "Île-de-France"
  },
  {
    "title": "Beachfront Villa in Bali",
    "description": "Private villa with ocean view, pool, and tropical garden.",
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "price": 160,
    "location": "Canggu",
    "country": "Indonesia"
  },
  {
    "title": "Venetian Canal Apartment",
    "description": "Charming flat beside the romantic canals of Venice.",
    "image": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    "price": 110,
    "location": "Venice",
    "country": "Italy"
  },
  {
    "title": "Santorini Cliffside House",
    "description": "Whitewashed villa with endless views of the Aegean Sea.",
    "image": "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
    "price": 220,
    "location": "Oia",
    "country": "Greece"
  },
  {
    "title": "Goan Beach Shack",
    "description": "Rustic beachfront stay with palm trees and waves.",
    "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "price": 60,
    "location": "Goa",
    "country": "India"
  },
  {
    "title": "Tulum Jungle Bungalow",
    "description": "Eco-friendly jungle escape with hammock and trees.",
    "image": "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    "price": 90,
    "location": "Tulum",
    "country": "Mexico"
  },
  {
    "title": "Barcelona Gothic Quarter Studio",
    "description": "Charming studio in the historic heart of Barcelona.",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "price": 95,
    "location": "Barcelona",
    "country": "Spain"
  },
  {
    "title": "Moroccan Riad",
    "description": "Traditional Moroccan home with stunning mosaics.",
    "image": "https://images.unsplash.com/photo-1560347876-aeef00ee58a1",
    "price": 75,
    "location": "Marrakesh",
    "country": "Marrakesh-Safi"
  },
  {
    "title": "Prague Fairytale Apartment",
    "description": "Vintage-styled apartment with cobbled street views.",
    "image": "https://images.unsplash.com/photo-1560343090-f0409e92791a",
    "price": 100,
    "location": "Prague",
    "country": "Czech Republic"
  },
  {
    "title": "Icelandic Hot Springs Lodge",
    "description": "Stay near geothermal wonders and icy peaks.",
    "image": "https://images.unsplash.com/photo-1574169208507-84376144848b",
    "price": 140,
    "location": "Selfoss",
    "country": "Iceland"
  },
  {
    "title": "Rio Hilltop Apartment",
    "description": "Loft apartment overlooking Rio’s coastline.",
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "price": 85,
    "location": "Rio de Janeiro",
    "country": "Brazil"
  },
  {
    "title": "Napa Vineyard Cottage",
    "description": "Charming cottage in the heart of wine country.",
    "image": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    "price": 170,
    "location": "Napa",
    "country": "Napa"
  },
  {
    "title": "Havana Colonial Home",
    "description": "Colorful home in the vibrant streets of Havana.",
    "image": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    "price": 65,
    "location": "Havana",
    "country": "La Habana"
  },
  {
    "title": "Cape Town Sea Villa",
    "description": "Villa with views of Table Mountain and ocean breeze.",
    "image": "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
    "price": 210,
    "location": "Cape Town",
    "country": "Western Cape"
  },
  {
    "title": "Seoul City Apartment",
    "description": "High-rise apartment with modern decor in Seoul.",
    "image": "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    "price": 100,
    "location": "Seoul",
    "country": "Seoul"
  },
  {
    "title": "Sydney Harbour View",
    "description": "Gorgeous apartment with views of Opera House.",
    "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "price": 190,
    "location": "Sydney",
    "country": "New South Wales"
  },
  {
    "title": "Tulum Jungle Bungalow",
    "description": "Eco bungalow in Tulum's lush jungle.",
    "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "price": 90,
    "location": "Tulum",
    "country": "Quintana Roo"
  },
  {
    "title": "Berlin Artist Loft",
    "description": "Trendy loft with creative workspace and views.",
    "image": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    "price": 130,
    "location": "Berlin",
    "country": "Berlin"
  },
  {
    "title": "Prague Old Town Flat",
    "description": "Apartment with views of cobbled Prague streets.",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "price": 100,
    "location": "Prague",
    "country": "Hlavní město Praha"
  },
  {
    "title": "Athens Acropolis Studio",
    "description": "Studio with balcony and direct Acropolis view.",
    "image": "https://images.unsplash.com/photo-1574169208507-84376144848b",
    "price": 80,
    "location": "Athens",
    "country": "Attica"
  },
  {
    "title": "Dubai Marina Apartment",
    "description": "Luxury apartment with infinity pool in Dubai Marina.",
    "image": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    "price": 230,
    "location": "Dubai",
    "country": "Dubai"
  },
  {
    "title": "Petra Desert Camp",
    "description": "Desert tent near Petra with Bedouin hospitality.",
    "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "price": 55,
    "location": "Wadi Musa",
    "country": "Ma'an"
  },
  {
    "title": "Himalayan Homestay",
    "description": "Rustic homestay in the Himalayas, perfect for hiking.",
    "image": "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    "price": 60,
    "location": "Leh",
    "country": "Ladakh"
  },
  {
    "title": "Vienna City Center Flat",
    "description": "Elegant apartment steps from the Vienna Opera.",
    "image": "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
    "price": 130,
    "location": "Vienna",
    "county": "Vienna"
  },
  {
    "title": "Lisbon River View Flat",
    "description": "Modern flat with river view and tile art.",
    "image": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    "price": 105,
    "location": "Lisbon",
    "county": "Lisbon District"
  },
  {
    "title": "Rio Hilltop Loft",
    "description": "Loft with panoramic views over Rio and Sugarloaf.",
    "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "price": 85,
    "location": "Rio de Janeiro",
    "county": "Rio de Janeiro"
  },
  {
    "title": "Scottish Castle Suite",
    "description": "Live like royalty in this castle tower suite.",
    "image": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    "price": 150,
    "location": "Inverness",
    "county": "Highland"
  },
  {
    "title": "Dubai Desert Villa",
    "description": "Private luxury desert villa with panoramic sand views.",
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "price": 300,
    "location": "Dubai",
    "county": "Dubai"
  }
]

  
  

  module.exports = { data: sampleListings};

