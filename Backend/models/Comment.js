module.exports = (sequelize, DataTypes) => {
  const Comment = sequelize.define('Comment', {
    commentID: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
    },
    ItemID: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    userID: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    content: {
        type: DataTypes.STRING(2000),
        allowNull: false,
    },
  });

  return Comment;
};