import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { User } from './User';
import { Transaction } from './Transaction';

@Table({
    tableName: 'goals',
    timestamps: true,
})
export class Goal extends Model {
    @Column({
        type: DataType.UUID,
        primaryKey: true,
        defaultValue: DataType.UUIDV4,
    })
    id!: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    userId!: string;

    @BelongsTo(() => User)
    user!: User;

    @Column({
        type: DataType.STRING(255),
        allowNull: false,
    })
    name!: string;

    @Column({
        type: DataType.DECIMAL(12, 2),
        allowNull: false,
    })
    targetAmount!: number;

    @Column({
        type: DataType.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0,
    })
    currentAmount!: number;

    @Column({
        type: DataType.DATEONLY,
        allowNull: false,
    })
    deadline!: Date;

    @Column({
        type: DataType.STRING(7),
        allowNull: true,
    })
    color!: string;

    @HasMany(() => Transaction)
    transactions!: Transaction[];
}
