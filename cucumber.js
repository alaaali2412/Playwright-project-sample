module.exports = {
    default: {
      require: ['Features/Steps/**/*.js', 'Features/Support/**/*.js'],
      format: ['progress'],
      paths: ['Features/**/*.feature'],
      parallel: 0,
    }
  };