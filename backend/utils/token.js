const blockedTokens = new Set();

const storeToken = (token) => {
  blockedTokens.add(token);
};

const tokenExists = (token) => {
  return blockedTokens.has(token);
};

module.exports = {
  storeToken,
  tokenExists,
};