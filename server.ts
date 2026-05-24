import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "Quick Store API" });
  });

  // Mock API for modules (to be expanded)
  app.get("/api/products", (req, res) => {
    res.json([
      { id: 1, name: "Amul Taaza Milk", price: 63, category: "Dairy", stock: 100 },
      { id: 2, name: "Aashirvaad Atta", price: 249, category: "Bakery", stock: 50 },
      { id: 3, name: "Tata Salt", price: 20, category: "Poultry", stock: 150 },
      { id: 4, name: "Organic Eggs", price: 120, category: "Poultry", stock: 30 },
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
