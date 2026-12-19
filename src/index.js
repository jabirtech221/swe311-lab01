// SPDX-License-Identifier: Apache-2.0

const express = require('express');
const _ = require('lodash');
const { getPoolConfig } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  const payload = _.pick(
    {
      status: 'ok',
      service: 'swe311-lab01',
      license: 'Apache-2.0',
      dbConfigured: Boolean(getPoolConfig().host),
    },
    ['status', 'service', 'license', 'dbConfigured']
  );
  res.json(payload);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`swe311-lab01 listening on port ${PORT}`);
  });
}

module.exports = app;
