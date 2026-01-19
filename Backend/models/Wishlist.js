module.exports = (sequelize, DataTypes) => {
    const Wishlist = sequelize.define('Wishlist', {
        WishlistID: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: DataTypes.UUID,
        },
        userID: {
            type: DataTypes.UUID,
            allowNull: false,
        },
    }, {
        timestamps: true,
    });

    return Wishlist;
};
