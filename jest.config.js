
/** @type {import('jest').Config} */
const config = {
 
  clearMocks: true,
  
  setupFilesAfterEnv:['<rootDir>/jest.setup.js'],
  collectCoverage: true,

  coverageDirectory: "coverage",

  testEnvironment: "jsdom",


  moduleNameMapper:{
    '\\.css$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|svg)$': '<rootDir>/__mocks__/fileMock.js'
  }
};

module.exports = config;
