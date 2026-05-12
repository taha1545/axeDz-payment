'use strict';

module.exports = (sequelize, DataTypes) => {
  const Wallet = sequelize.define(
    'Wallet',
    {
      id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
      user_id: { type: DataTypes.INTEGER, allowNull: false, unique: true },
      balance: { type: DataTypes.DECIMAL(18, 2), allowNull: false, defaultValue: 0 },
      currency: { type: DataTypes.STRING, allowNull: false, defaultValue: 'DZD' },
      is_free: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      free_expires_at: { type: DataTypes.DATE, allowNull: true },
      created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    },
    {
      tableName: 'wallets',
      underscored: true,
      timestamps: false,
    },
  );

  Wallet.associate = (models) => {
    Wallet.hasMany(models.Transaction, { foreignKey: 'wallet_id', sourceKey: 'id' });
  };

  return Wallet;
};
