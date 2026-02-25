'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.createTable('shops', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },

      shop: {
        type: Sequelize.STRING(255),
        allowNull: false,
        unique: true,
      },

      access_token: {
        type: Sequelize.TEXT,
        allowNull: false,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal(
          'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
        ),
      },
    });

    await queryInterface.addIndex('shops', ['shop']);

    
    await queryInterface.createTable('orders', {
      id: {
        type: Sequelize.STRING(100), 
        primaryKey: true,
        allowNull: false,
      },

      shop: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      name: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      total_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      },

      currency: {
        type: Sequelize.STRING(10),
        allowNull: true,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal(
          'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
        ),
      },
    });

    await queryInterface.addIndex('orders', ['shop']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('orders');
    await queryInterface.dropTable('shops');
  },
};