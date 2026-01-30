module.exports = (sequelize, DataTypes) => {
  const WishlistItem = sequelize.define(
    "WishlistItem",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
      },
      wishlistID: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "Wishlists",
          key: "WishlistID",
        },
      },
      itemID: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "Items",
          key: "ItemID",
        },
      },
      addedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "WishlistItems",
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ["wishlistID", "itemID"],
        },
      ],
    }
  );

  return WishlistItem;
};
