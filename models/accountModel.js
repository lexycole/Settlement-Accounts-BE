const accountsData = require('../data.json');

const getAllAccounts = () => {
  return accountsData;
};

module.exports = { getAllAccounts };