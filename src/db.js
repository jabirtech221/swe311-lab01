// SPDX-License-Identifier: Apache-2.0

const mysql = require('mysql2/promise');

function getPoolConfig() {
  return {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    database: process.env.DB_NAME || 'swe311_lab01',
    waitForConnections: true,
    connectionLimit: 10,
  };
}

function createPool() {
  return mysql.createPool(getPoolConfig());
}

module.exports = {
  getPoolConfig,
  createPool,
};
