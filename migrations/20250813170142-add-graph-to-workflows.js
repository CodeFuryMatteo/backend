'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('workflows', 'graph', {
      type: Sequelize.JSONB, // or Sequelize.TEXT depending on your needs
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('workflows', 'graph');
  }
};
