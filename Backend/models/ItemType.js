module.exports = (sequelize, DataTypes) => {
    const ItemType = sequelize.define(
        'ItemType', {
            typeID: {
                type: DataTypes.UUID,
                primaryKey: true,
                allowNull: false,
            },
            ItemType: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true,
            }
        }
    ) 
    console.log(ItemType === sequelize.models.ItemType);
    return ItemType;
}