module.exports = (sequelize, DataTypes) => {
    const Item = sequelize.define(
        'Item', {
            ItemID: {
                type: DataTypes.UUID,
                primaryKey: true,
                allowNull: false,
            },
            ItemType: {
                type: DataTypes.STRING,
                allowNull: false,
                references: {
                    model: 'ItemTypes',
                    key: 'ItemType',
                }
            },
            Collection: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            Condition: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            Description: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            Name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            Rarity: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            ReleaseYear: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
        }
    ) 
    console.log(Item === sequelize.models.Item);
    return Item;
}