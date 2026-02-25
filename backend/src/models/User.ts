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
    id!: string;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
    })
    name!: string;

    @Column({
        type: DataType.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    })
    email!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    passwordHash!: string;

    @Default('USD')
    @Column({
        type: DataType.STRING(3),
        allowNull: false,
    })
    currency!: string;

    @HasMany(() => Transaction)
    transactions!: Transaction[];

    @HasMany(() => Category)
    categories!: Category[];

    @HasMany(() => Goal)
    goals!: Goal[];
}
