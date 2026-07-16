export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 20,
  maxLimit: 100,
};

export const SCORE_BOUNDS = { MIN: 0, MAX: 100 };

export const PASSWORD_MIN_LENGTH = 10;
export const DISPLAY_NAME_MIN_LENGTH = 2;
export const DISPLAY_NAME_MAX_LENGTH = 40;
export const JUSTIFICATION_MIN_LENGTH = 50;
export const JUSTIFICATION_MAX_LENGTH = 2000;

export const MINIMUM_EFFORT_GATE = {
  MIN_ACTIONS: 3,
  MIN_WORD_COUNT: 20,
  CAPPED_SCORE: 40,
};

// bcrypt cost factor — 06-Authentication.md §7
export const BCRYPT_COST_FACTOR = 12;

export const ENGINE_VERSION = "1.0.0";
