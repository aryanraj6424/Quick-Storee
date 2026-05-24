// src/data/productData.ts

export const categories = {
  "Fresh": {
    subs: ["Fruits & Vegetables", "Bakery & Butter", "Dairy", "Eggs, Meat & Fish"],
    products: [
      { id: 1, name: "Coriander Leaves", price: 40, unit: "100 g", image: "https://images.unsplash.com/photo-1596040033229-a9821c058c42?auto=format&fit=crop&q=80&w=200" },
      { id: 2, name: "Tomato Local", price: 61, unit: "500 g", image: "https://images.unsplash.com/photo-1592924357228-95244a56a315?auto=format&fit=crop&q=80&w=200" },
      { id: 3, name: "Amul Taaza Milk", price: 63, unit: "1 L", image: "https://images.unsplash.com/photo-1550583724-1255818c053b?auto=format&fit=crop&q=80&w=200" },
      { id: 4, name: "Brown Bread", price: 45, unit: "400 g", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=200" },
      { id: 5, name: "Fresh Banana", price: 49, unit: "1 kg", image: "https://images.unsplash.com/photo-1571771894821-ad9961135b4e?auto=format&fit=crop&q=80&w=200" },
      { id: 6, name: "Organic Eggs", price: 90, unit: "6 pcs", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=200" },
      { id: 7, name: "Greek Yogurt", price: 120, unit: "200 g", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=200" },
      { id: 8, name: "Butter Salted", price: 55, unit: "100 g", image: "https://images.unsplash.com/photo-1589985270826-c072e746535f?auto=format&fit=crop&q=80&w=200" },
      { id: 9, name: "Chicken Breast", price: 250, unit: "500 g", image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&q=80&w=200" },
      { id: 10, name: "Broccoli", price: 75, unit: "250 g", image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&q=80&w=200" }
    ]
  },
  "Grocery & Kitchen": {
    subs: ["Atta, Rice, Oil & Dal", "Masala", "Dry Fruits", "Packed Food"],
    products: [
      { id: 11, name: "Aashirvaad Atta", price: 249, unit: "5 kg", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=200" },
      { id: 12, name: "Fortune Refined Oil", price: 160, unit: "1 L", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=200" },
      { id: 13, name: "Premium Almonds", price: 350, unit: "250 g", image: "https://images.unsplash.com/photo-1515276682443-4dcde6ec7a7e?auto=format&fit=crop&q=80&w=200" },
      { id: 14, name: "Tata Salt", price: 25, unit: "1 kg", image: "https://images.unsplash.com/photo-1599490659223-e1539e7244ec?auto=format&fit=crop&q=80&w=200" },
      { id: 15, name: "Basmati Rice", price: 180, unit: "1 kg", image: "https://images.unsplash.com/photo-1586201375761-83865001e88c?auto=format&fit=crop&q=80&w=200" },
      { id: 16, name: "Toor Dal", price: 140, unit: "1 kg", image: "https://images.unsplash.com/photo-1584931252119-943e031e133d?auto=format&fit=crop&q=80&w=200" },
      { id: 17, name: "Cumin Seeds", price: 80, unit: "100 g", image: "https://images.unsplash.com/photo-1596040033229-a9821c058c42?auto=format&fit=crop&q=80&w=200" },
      { id: 18, name: "Cashew Nuts", price: 400, unit: "250 g", image: "https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&q=80&w=200" },
      { id: 19, name: "Honey", price: 210, unit: "500 g", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=200" },
      { id: 20, name: "Pasta Penne", price: 95, unit: "500 g", image: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&q=80&w=200" }
    ]
  },
  "Snacks & Drinks": {
    subs: ["Tea, Coffee & More", "Ice Creams & More", "Frozen Food", "Sweets & Cravings"],
    products: [
      { id: 21, name: "Nescafe Classic", price: 180, unit: "50 g", image: "https://images.unsplash.com/photo-1558961309-dbdf71799f5a?auto=format&fit=crop&q=80&w=200" },
      { id: 22, name: "Maggi Noodles", price: 70, unit: "280 g", image: "https://images.unsplash.com/photo-1570197781417-0cce3f3f2d29?auto=format&fit=crop&q=80&w=200" },
      { id: 23, name: "Green Tea", price: 150, unit: "20 bags", image: "https://images.unsplash.com/photo-1548590919-a81a1491752b?auto=format&fit=crop&q=80&w=200" },
      { id: 24, name: "Chocolate Ice Cream", price: 220, unit: "500 ml", image: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&q=80&w=200" },
      { id: 25, name: "Potato Chips", price: 30, unit: "50 g", image: "https://images.unsplash.com/photo-1566478989084-a6369528d229?auto=format&fit=crop&q=80&w=200" },
      { id: 26, name: "Orange Juice", price: 110, unit: "1 L", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=200" },
      { id: 27, name: "Frozen Peas", price: 60, unit: "500 g", image: "https://images.unsplash.com/photo-1557844352-761f2565b4b6?auto=format&fit=crop&q=80&w=200" },
      { id: 28, name: "Gulab Jamun", price: 130, unit: "500 g", image: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&q=80&w=200" },
      { id: 29, name: "Energy Drink", price: 90, unit: "250 ml", image: "https://images.unsplash.com/photo-1624517452488-04861329486c?auto=format&fit=crop&q=80&w=200" },
      { id: 30, name: "Biscuits", price: 40, unit: "150 g", image: "https://images.unsplash.com/photo-1558961309-dbdf71799f5a?auto=format&fit=crop&q=80&w=200" }
    ]
  },
  "Personal Care": {
    subs: ["Skin Care", "Hair Care", "Bath & Body", "Grooming Essentials"],
    products: [
      { id: 31, name: "Dove Soap Bar", price: 48, unit: "125 g", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=200" },
      { id: 32, name: "Nivea Body Lotion", price: 299, unit: "200 ml", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=200" },
      { id: 33, name: "Shampoo", price: 350, unit: "300 ml", image: "https://images.unsplash.com/photo-1527799822367-a5da06d5c54c?auto=format&fit=crop&q=80&w=200" },
      { id: 34, name: "Toothpaste", price: 110, unit: "150 g", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=200" },
      { id: 35, name: "Face Wash", price: 180, unit: "100 ml", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=200" },
      { id: 36, name: "Hair Oil", price: 220, unit: "200 ml", image: "https://images.unsplash.com/photo-1527799822367-a5da06d5c54c?auto=format&fit=crop&q=80&w=200" },
      { id: 37, name: "Deodorant", price: 250, unit: "150 ml", image: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&q=80&w=200" },
      { id: 38, name: "Sunscreen", price: 400, unit: "50 ml", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=200" },
      { id: 39, name: "Hand Wash", price: 90, unit: "250 ml", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=200" },
      { id: 40, name: "Shaving Cream", price: 150, unit: "100 g", image: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&q=80&w=200" }
    ]
  }
};