import {
    Table,
    Column,
    Model,
    DataType,
    PrimaryKey,
    CreatedAt,
    UpdatedAt,
    DeletedAt,
} from 'sequelize-typescript';

export enum ConfigPurpose {
    SETTLEMENT_CALCULATION = 'settlement_calculation',
    SYSTEM_VARIABLES = 'system_variables',
    NOTIFICATIONS = 'notifications',
}

@Table({
    tableName: 'configs',
    timestamps: true,
    paranoid: true,
})
export class Config extends Model<Config> {
    @PrimaryKey
    @Column({
        type: DataType.CHAR(36),
        allowNull: false,
    })
    declare id: string;

    @PrimaryKey
    @Column({
        type: DataType.STRING(255),
        allowNull: false,
    })
    declare key: string;

    @Column({
        type: DataType.JSON,
        allowNull: false,
    })
    declare value: Record<string, any>;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
    })
    declare description: string;

    @Column({
        type: DataType.DATE,
        allowNull: true,
        field: 'expiry_time',
    })
    declare expiryTime: Date | null;

    @Column({
        type: DataType.ENUM(...Object.values(ConfigPurpose)),
        allowNull: true,
    })
    declare purpose: ConfigPurpose | null;

    @Column({
        type: DataType.CHAR(36),
        allowNull: true,
        field: 'created_by',
    })
    declare createdBy: string | null;

    @Column({
        type: DataType.CHAR(36),
        allowNull: true,
        field: 'updated_by',
    })
    declare updatedBy: string | null;
}

