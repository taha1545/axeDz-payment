'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // 
    await queryInterface.sequelize.query(`
      CREATE EXTENSION IF NOT EXISTS "pgcrypto";
    `);

    await queryInterface.createTable('wallets', {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
      },

      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true,
      },

      // 🏦 Wallet balance
      balance: {
        type: Sequelize.DECIMAL(20, 2),
        allowNull: false,
        defaultValue: 0,
      },

      currency: {
        type: Sequelize.STRING(3),
        allowNull: false,
      },

      is_free: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },

      free_expires_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('NOW()'),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('NOW()'),
      },
    });

    await queryInterface.addIndex('wallets', ['user_id'], {
      unique: true,
      name: 'idx_wallets_user_id',
    });

    await queryInterface.addIndex('wallets', ['currency'], {
      name: 'idx_wallets_currency',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('wallets');
  },
};