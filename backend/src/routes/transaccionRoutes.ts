import { Router } from 'express';
import { TransaccionController } from '../controllers/TransaccionController';

const router = Router();

// POST /api/transacciones - Crea una nueva transacción
router.post('/', TransaccionController.createTransaction);

// GET /api/transacciones/:userId - Obtiene todas las transacciones de un usuario específico
router.get('/:userId', TransaccionController.getTransactionsByUser);

export default router;
