import { Request, Response } from 'express';
import { z } from 'zod';
import { User } from '../models/User';

// DTO: Validación de entrada para registro de usuario
export const createUserSchema = z.object({
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
    email: z.string().email("Debe ser un correo electrónico válido"),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres")
});

export class UsuarioController {

    // Registrar un nuevo usuario
    static createUser = async (req: Request, res: Response): Promise<void> => {
        try {
            // 1) Validación Zod
            const validation = createUserSchema.safeParse(req.body);
            if (!validation.success) {
                res.status(400).json({
                    ok: false,
                    message: 'Error de validación en el registro',
                    errors: validation.error.format()
                });
                return;
            }

            const { name, email, password } = validation.data;

            // 2) Verificar si el usuario ya existe (Unique Constraint)
            const exists = await User.findOne({ where: { email } });
            if (exists) {
                res.status(400).json({
                    ok: false,
                    message: 'El correo electrónico ya está registrado'
                });
                return;
            }

            // 3) Crear Usuario
            // TODO: En un futuro agregar encriptación con bcrypt antes de crear
            const user = await User.create({
                name,
                email,
                passwordHash: password // Temporalmente lo guardamos así
            });

            // 4) Limpiamos el password de la respuesta devuelta por Sequelize
            const userResponse = user.toJSON();
            delete userResponse.passwordHash;

            // 5) Respuesta de Retorno Exitoso
            res.status(201).json({
                ok: true,
                message: 'Usuario registrado con éxito',
                data: userResponse
            });

        } catch (error) {
            console.error('[UsuarioController.createUser] Error:', error);
            res.status(500).json({
                ok: false,
                message: 'Error interno al registrar el usuario',
                errors: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }
}
