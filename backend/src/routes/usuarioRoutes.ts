import { Router } from 'express';
import { UsuarioController } from '../controllers/UsuarioController';

const router = Router();

// POST /api/usuarios - Registra un nuevo usuario
router.post('/', UsuarioController.createUser);

export default router;
