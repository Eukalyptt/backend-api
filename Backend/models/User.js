module.exports = (sequelize, DataTypes) => {
    const user = sequelize.define(
        'User', {
            userID: {
                type: DataTypes.UUID,
                primaryKey: true,
                defaultValue: DataTypes.UUID
            },
            Username: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true,
            },
            Password: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            Email: {
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    isEmail: true,
                },
                unique: true,
            }
        }
    ) 
    console.log(user === sequelize.models.User);
    return user;
}