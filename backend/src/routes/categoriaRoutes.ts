import { Router } from 'express';
import { CategoriaController } from '../controllers/CategoriaController';

const router = Router();

// GET /api/categorias - Obtiene todas las categorías
router.get('/', CategoriaController.getCategories);

// POST /api/categorias - Crea una nueva categoría
router.post('/', CategoriaController.createCategory);

// PUT /api/categorias/:id - Actualiza una categoría existente
router.put('/:id', CategoriaController.updateCategory);

export default router;
