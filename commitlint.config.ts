enum Level {
  DISABLE = 0,
  WARN = 1,
  ERROR = 2,
}

// oxlint-disable-next-line import/no-anonymous-default-export
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-empty': [Level.ERROR, 'never'],
  },
};
