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
    declare id: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    declare userId: string;

    @BelongsTo(() => User)
    declare user: User;

    @Column({
        type: DataType.STRING(255),
        allowNull: false,
    })
    declare name: string;

    @Column({
        type: DataType.DECIMAL(12, 2),
        allowNull: false,
    })
    declare targetAmount: number;

    @Column({
        type: DataType.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0,
    })
    declare currentAmount: number;

    @Column({
        type: DataType.DATEONLY,
        allowNull: false,
    })
    declare deadline: Date;

    @Column({
        type: DataType.STRING(7),
        allowNull: true,
    })
    declare color: string;

    @HasMany(() => Transaction)
    declare transactions: Transaction[];
}
