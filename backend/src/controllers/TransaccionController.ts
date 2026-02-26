import { Request, Response } from 'express';
import { z } from 'zod';
import { Transaction } from '../models/Transaction';
import { Category } from '../models/Category';

// Zod schema para validar la entrada (DTO)
export const createTransactionSchema = z.object({
    userId: z.string().uuid("El userId debe ser un UUID válido"),
    categoryId: z.string().uuid("El categoryId debe ser un UUID válido"),
    // TODO: A futuro validar que existan el Category y User en BD dentro de un servicio
    amount: z.number().positive("El monto debe ser un numero positivo"),
    type: z.enum(['INCOME', 'EXPENSE', 'SAVING'], {
        message: "El tipo debe ser INCOME, EXPENSE o SAVING"
    }),
    date: z.string().datetime({ message: "La fecha debe estar en formato ISO 8601" }).optional()
        .transform(val => val ? new Date(val) : new Date()), // Valor por defecto: hoy
    description: z.string().optional(),
    goalId: z.string().uuid().optional(),
    isFixedMonthly: z.boolean().optional()
});

export class TransaccionController {

    // Crear una nueva transacción
    static createTransaction = async (req: Request, res: Response): Promise<void> => {
        try {
            // 1) Validación de input con Zod
            const validation = createTransactionSchema.safeParse(req.body);

            if (!validation.success) {
                res.status(400).json({
                    ok: false,
                    message: 'Error de validación en la transacción',
                    errors: validation.error.format()
                });
                return;
            }

            const data = validation.data;

            // 2) Lógica de Negocio (Persistencia)
            const transaction = await Transaction.create({ ...data });

            // 3) Respuesta Exitosas
            res.status(201).json({
                ok: true,
                message: 'Transacción creada con éxito',
                data: transaction
            });

        } catch (error) {
            console.error('[TransaccionController.createTransaction] Error:', error);
            res.status(500).json({
                ok: false,
                message: 'Error interno al crear la transacción',
                errors: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    // Obtener transacciones por usuario
    static getTransactionsByUser = async (req: Request, res: Response): Promise<void> => {
        try {
            const { userId } = req.params;

            // 1) Validación simple del parámetro de ruta
            const isUuid = z.string().uuid().safeParse(userId);
            if (!isUuid.success) {
                res.status(400).json({
                    ok: false,
                    message: 'El ID de usuario proporcionado no es válido'
                });
                return;
            }

            // 2) Consulta a BD (Usar includes para traer la categoría cruzada optimiza frontend)
            const transactions = await Transaction.findAll({
                where: { userId },
                include: [{
                    model: Category,
                    attributes: ['id', 'name', 'type', 'color', 'icon']
                }],
                order: [['date', 'DESC']]
            });

            // 3) Respuesta exitosa (Siempre un Array en listados)
            res.status(200).json({
                ok: true,
                data: transactions
            });

        } catch (error) {
            console.error('[TransaccionController.getTransactionsByUser] Error:', error);
            res.status(500).json({
                ok: false,
                message: 'Error al obtener el listado de transacciones',
                errors: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }
}
