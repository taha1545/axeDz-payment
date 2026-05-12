'use strict';

module.exports = (sequelize, DataTypes) => {
  const Transaction = sequelize.define(
    'Transaction',
    {
      id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      wallet_id: { type: DataTypes.UUID, allowNull: false },
      type: { type: DataTypes.ENUM('credit', 'debit'), allowNull: false },
      amount: { type: DataTypes.DECIMAL(18, 2), allowNull: false },
      status: { type: DataTypes.ENUM('pending', 'success', 'failed'), allowNull: false, defaultValue: 'pending' },
      reference_id: { type: DataTypes.STRING, allowNull: false, unique: true },
      created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    },
    {
      tableName: 'transactions',
      underscored: true,
      timestamps: false,
    },
  );

  Transaction.associate = (models) => {
    Transaction.belongsTo(models.Wallet, { foreignKey: 'wallet_id', targetKey: 'id' });
  };

  return Transaction;
};
