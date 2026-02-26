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
    declare id: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: true, // Si es null, es una categoría global/por defecto
    })
    declare userId: string | null;

    @BelongsTo(() => User)
    declare user: User;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
    })
    declare name: string;

    @Column({
        type: DataType.ENUM('INCOME', 'EXPENSE', 'SAVING'),
        allowNull: false,
    })
    declare type: CategoryType;

    @Column({
        type: DataType.STRING(7),
        allowNull: true,
    })
    declare color: string;

    @Column({
        type: DataType.STRING(50),
        allowNull: true,
    })
    declare icon: string;

    @HasMany(() => Transaction)
    declare transactions: Transaction[];
}
