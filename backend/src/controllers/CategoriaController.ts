import { Request, Response } from 'express';
import { z } from 'zod';
import { Category } from '../models/Category';

// DTO: Validación de entrada para creación de categoría
export const createCategorySchema = z.object({
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
    type: z.enum(['INCOME', 'EXPENSE', 'SAVING'], {
        message: "El tipo debe ser INCOME, EXPENSE o SAVING"
    }),
    color: z.string().length(7, "El color debe ser un código HEX válido (ej. #FFFFFF)").startsWith('#').optional(),
    icon: z.string().optional()
});

export class CategoriaController {

    // Crear una nueva categoría
    static createCategory = async (req: Request, res: Response): Promise<void> => {
        try {
            // 1) Validación Zod
            const validation = createCategorySchema.safeParse(req.body);
            if (!validation.success) {
                res.status(400).json({
                    ok: false,
                    message: 'Error de validación en la categoría',
                    errors: validation.error.format()
                });
                return;
            }

            const data = validation.data;

            // 2) Crear Categoría en BD
            // TODO: En el futuro agregar el userId para saber de quién es la categoría (ahora lo dejamos como global/null si no se envía)
            const category = await Category.create({ ...data });

            // 3) Respuesta Exitosa
            res.status(201).json({
                ok: true,
                message: 'Categoría creada con éxito',
                data: category
            });

        } catch (error) {
            console.error('[CategoriaController.createCategory] Error:', error);
            res.status(500).json({
                ok: false,
                message: 'Error interno al crear la categoría',
                errors: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    // Obtener todas las categorías
    static getCategories = async (req: Request, res: Response): Promise<void> => {
        try {
            // TODO: Filtrar por userId cuando tengamos autenticación implementada
            const categories = await Category.findAll({
                order: [['name', 'ASC']]
            });

            res.status(200).json({
                ok: true,
                data: categories
            });

        } catch (error) {
            console.error('[CategoriaController.getCategories] Error:', error);
            res.status(500).json({
                ok: false,
                message: 'Error al obtener el listado de categorías',
                errors: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }

    // Actualizar una categoría existente
    static updateCategory = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;

            // 1) ¿Existe la categoría?
            const category = await Category.findByPk(id as string);
            if (!category) {
                res.status(404).json({
                    ok: false,
                    message: `La categoría con ID ${id} no existe`
                });
                return;
            }

            // 2) Validación Zod (reutilizamos el schema de creación)
            const validation = createCategorySchema.safeParse(req.body);
            if (!validation.success) {
                res.status(400).json({
                    ok: false,
                    message: 'Error de validación al actualizar la categoría',
                    errors: validation.error.format()
                });
                return;
            }

            // 3) Actualizar en BD
            await category.update(validation.data);

            res.status(200).json({
                ok: true,
                message: 'Categoría actualizada con éxito',
                data: category
            });

        } catch (error) {
            console.error('[CategoriaController.updateCategory] Error:', error);
            res.status(500).json({
                ok: false,
                message: 'Error interno al actualizar la categoría',
                errors: error instanceof Error ? error.message : 'Error desconocido'
            });
        }
    }
}
