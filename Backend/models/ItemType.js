module.exports = (sequelize, DataTypes) => {
    const ItemType = sequelize.define(
        'Item Type', {
            typeID: {
                type: DataTypes.UUID,
                primaryKey: true,
                defaultValue: DataTypes.UUID
            },
            ItemType: {
                type: DataTypes.STRING,
                allowNull: false,
            }
        }
    ) 
    console.log(ItemType === sequelize.models.ItemType);
    return ItemType;
}