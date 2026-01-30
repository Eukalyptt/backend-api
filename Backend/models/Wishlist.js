module.exports = (sequelize, DataTypes) => {
  const Wishlist = sequelize.define(
    "Wishlist",
    {
      WishlistID: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
      },
      userID: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true, 
      },
    },
    {
      timestamps: true,
      tableName: "Wishlists",
    }
  );

  return Wishlist;
};
