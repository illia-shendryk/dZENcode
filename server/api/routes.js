import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllArrivals,
  getArrivalById,
  createArrival,
  updateArrival,
  deleteArrival,
  getProductsByArrivalId,
  getProductsByCategory,
} from '../../src/lib/data/storage.js';
import {
  broadcastProductCreated,
  broadcastProductUpdated,
  broadcastProductDeleted,
  broadcastProductsUpdate,
  broadcastArrivalCreated,
  broadcastArrivalUpdated,
  broadcastArrivalDeleted,
  broadcastArrivalsUpdate,
} from './broadcast.js';
import authRoutes from './auth.js';

const router = express.Router();
router.use(express.json());
router.use('/auth', authRoutes);

// ============= PRODUCTS ROUTES =============
// GET /api/products - получить все продукты или продукты по категории
router.get('/products', async (req, res) => {
  try {
    const { category } = req.query;

    let products;
    if (category && category !== 'all') {
      products = await getProductsByCategory(category);
    } else {
      products = await getAllProducts();
    }

    res.json({ products });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/products/by-arrival/:arrivalId - получить продукты по arrivalId
router.get('/products/by-arrival/:arrivalId', async (req, res) => {
  try {
    const arrivalId = parseInt(req.params.arrivalId);
    const products = await getProductsByArrivalId(arrivalId);
    res.json({ products });
  } catch (error) {
    console.error('Error fetching products by arrival:', error);
    res.status(500).json({ error: 'Failed to fetch products by arrival' });
  }
});

// GET /api/products/:id - получить продукт по ID
router.get('/products/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const product = await getProductById(id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// POST /api/products - создать новый продукт
router.post('/products', async (req, res) => {
  try {
    const productData = req.body;

    if (!productData.name || !productData.category) {
      return res.status(400).json({ error: 'Name and category are required' });
    }

    const newProduct = await createProduct(productData);

    // Broadcast создание продукта
    broadcastProductCreated(newProduct);

    // Если продукт привязан к arrival, broadcast обновленный arrival
    if (newProduct.arrivalId) {
      const updatedArrival = await getArrivalById(newProduct.arrivalId);
      if (updatedArrival) {
        broadcastArrivalUpdated(updatedArrival);
      }
    }

    res.status(201).json({ product: newProduct });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// PUT /api/products/:id - обновить продукт
router.put('/products/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updates = req.body;

    // Получаем старый продукт для отслеживания изменений arrivalId
    const oldProduct = await getProductById(id);

    const updatedProduct = await updateProduct(id, updates);

    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Broadcast обновление продукта
    broadcastProductUpdated(updatedProduct);

    // Broadcast обновленные arrivals если изменились price или arrivalId
    const affectedArrivalIds = new Set();
    if (oldProduct?.arrivalId) affectedArrivalIds.add(oldProduct.arrivalId);
    if (updatedProduct.arrivalId) affectedArrivalIds.add(updatedProduct.arrivalId);

    for (const arrivalId of affectedArrivalIds) {
      const updatedArrival = await getArrivalById(arrivalId);
      if (updatedArrival) {
        broadcastArrivalUpdated(updatedArrival);
      }
    }

    res.json({ product: updatedProduct });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// DELETE /api/products/:id - удалить продукт
router.delete('/products/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await deleteProduct(id);

    if (!result.success) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Broadcast удаление продукта
    broadcastProductDeleted(id);

    // Если продукт был привязан к arrival, получаем обновленный arrival и broadcast его
    if (result.arrivalId) {
      const updatedArrival = await getArrivalById(result.arrivalId);
      if (updatedArrival) {
        broadcastArrivalUpdated(updatedArrival);
      }
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// ============= ARRIVALS ROUTES =============
// GET /api/arrivals - получить все приходы
router.get('/arrivals', async (req, res) => {
  try {
    const arrivals = await getAllArrivals();
    res.json({ arrivals });
  } catch (error) {
    console.error('Error fetching arrivals:', error);
    res.status(500).json({ error: 'Failed to fetch arrivals' });
  }
});

// GET /api/arrivals/:id - получить приход по ID
router.get('/arrivals/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const arrival = await getArrivalById(id);

    if (!arrival) {
      return res.status(404).json({ error: 'Arrival not found' });
    }

    res.json({ arrival });
  } catch (error) {
    console.error('Error fetching arrival:', error);
    res.status(500).json({ error: 'Failed to fetch arrival' });
  }
});

// POST /api/arrivals - создать новый приход
router.post('/arrivals', async (req, res) => {
  try {
    const arrivalData = req.body;

    if (!arrivalData.name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const newArrival = await createArrival(arrivalData);

    // Broadcast обновление всем подключенным клиентам
    broadcastArrivalCreated(newArrival);

    res.status(201).json({ arrival: newArrival });
  } catch (error) {
    console.error('Error creating arrival:', error);
    res.status(500).json({ error: 'Failed to create arrival' });
  }
});

// PUT /api/arrivals/:id - обновить приход
router.put('/arrivals/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updates = req.body;

    const updatedArrival = await updateArrival(id, updates);

    if (!updatedArrival) {
      return res.status(404).json({ error: 'Arrival not found' });
    }

    // Broadcast обновление всем подключенным клиентам
    broadcastArrivalUpdated(updatedArrival);

    res.json({ arrival: updatedArrival });
  } catch (error) {
    console.error('Error updating arrival:', error);
    res.status(500).json({ error: 'Failed to update arrival' });
  }
});

// DELETE /api/arrivals/:id - удалить приход
router.delete('/arrivals/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await deleteArrival(id);

    if (!result.success) {
      return res.status(404).json({ error: 'Arrival not found' });
    }

    // Broadcast удаление arrival
    broadcastArrivalDeleted(id);

    // Broadcast удаление всех связанных продуктов
    result.deletedProductIds.forEach(productId => {
      broadcastProductDeleted(productId);
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting arrival:', error);
    res.status(500).json({ error: 'Failed to delete arrival' });
  }
});

// ============= HEALTH CHECK =============
// GET /api/health - health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: Date.now(),
    service: 'ssr-app',
  });
});

export default router;