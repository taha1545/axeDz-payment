'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      CREATE EXTENSION IF NOT EXISTS "pgcrypto";
    `);

    await queryInterface.createTable('transactions', {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
      },

      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      wallet_id: {
        type: Sequelize.UUID,
        allowNull: false,
      },

      type: {
        type: Sequelize.ENUM('credit', 'debit'),
        allowNull: false,
      },

      amount: {
        type: Sequelize.DECIMAL(18, 2),
        allowNull: false,
      },

      status: {
        type: Sequelize.ENUM('pending', 'success', 'failed'),
        allowNull: false,
        defaultValue: 'pending',
      },

      reference_id: {
        type: Sequelize.STRING,
        allowNull: true,
        unique: true,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
    });

    await queryInterface.addIndex('transactions', ['user_id'], {
      name: 'idx_transactions_user_id',
    });

    await queryInterface.addIndex('transactions', ['wallet_id'], {
      name: 'idx_transactions_wallet_id',
    });

    await queryInterface.addIndex('transactions', ['created_at'], {
      name: 'idx_transactions_created_at',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('transactions');
    await queryInterface.sequelize.query(`DROP TYPE IF EXISTS "enum_transactions_type";`);
    await queryInterface.sequelize.query(`DROP TYPE IF EXISTS "enum_transactions_status";`);
  },
};