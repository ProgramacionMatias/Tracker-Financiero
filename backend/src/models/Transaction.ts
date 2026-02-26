import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { User } from './User';
import { Category } from './Category';
import { Goal } from './Goal';

export type TransactionType = 'INCOME' | 'EXPENSE' | 'SAVING';

@Table({
    tableName: 'transactions',
    timestamps: true,
})
export class Transaction extends Model {
    @Column({
        type: DataType.UUID,
        primaryKey: true,
        defaultValue: DataType.UUIDV4,
    })
    declare id: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    declare userId: string;

    @BelongsTo(() => User)
    declare user: User;

    @ForeignKey(() => Category)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    declare categoryId: string;

    @BelongsTo(() => Category)
    declare category: Category;

    @ForeignKey(() => Goal)
    @Column({
        type: DataType.UUID,
        allowNull: true, // Nullable porque no todas las transacciones van a una meta
    })
    declare goalId: string | null;

    @BelongsTo(() => Goal)
    declare goal: Goal;

    @Column({
        type: DataType.DECIMAL(12, 2),
        allowNull: false,
    })
    declare amount: number;

    @Column({
        type: DataType.ENUM('INCOME', 'EXPENSE', 'SAVING'),
        allowNull: false,
    })
    declare type: TransactionType;

    @Column({
        type: DataType.DATE,
        allowNull: false,
    })
    declare date: Date;

    @Column({
        type: DataType.STRING(255),
        allowNull: true,
    })
    declare description: string;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    })
    declare isFixedMonthly: boolean;
}
