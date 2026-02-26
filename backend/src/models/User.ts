import { Table, Column, Model, DataType, HasMany, Default } from 'sequelize-typescript';
import { Transaction } from './Transaction';
import { Category } from './Category';
import { Goal } from './Goal';

@Table({
    tableName: 'users',
    timestamps: true,
})
export class User extends Model {
    @Column({
        type: DataType.UUID,
        primaryKey: true,
        defaultValue: DataType.UUIDV4,
    })
    declare id: string;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
    })
    declare name: string;

    @Column({
        type: DataType.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    })
    declare email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    declare passwordHash: string;

    @Default('USD')
    @Column({
        type: DataType.STRING(3),
        allowNull: false,
    })
    declare currency: string;

    @HasMany(() => Transaction)
    declare transactions: Transaction[];

    @HasMany(() => Category)
    declare categories: Category[];

    @HasMany(() => Goal)
    declare goals: Goal[];
}
