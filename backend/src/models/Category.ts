import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { User } from './User';
import { Transaction } from './Transaction';

export type CategoryType = 'INCOME' | 'EXPENSE' | 'SAVING';

@Table({
    tableName: 'categories',
    timestamps: true,
})
export class Category extends Model {
    @Column({
        type: DataType.UUID,
        primaryKey: true,
        defaultValue: DataType.UUIDV4,
    })
    id!: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: true, // Si es null, es una categoría global/por defecto
    })
    userId!: string | null;

    @BelongsTo(() => User)
    user!: User;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
    })
    name!: string;

    @Column({
        type: DataType.ENUM('INCOME', 'EXPENSE', 'SAVING'),
        allowNull: false,
    })
    type!: CategoryType;

    @Column({
        type: DataType.STRING(7),
        allowNull: true,
    })
    color!: string;

    @Column({
        type: DataType.STRING(50),
        allowNull: true,
    })
    icon!: string;

    @HasMany(() => Transaction)
    transactions!: Transaction[];
}
