exports.up = (pgm) => {
  pgm.addColumns('categories', {
    description: { type: 'TEXT' },
    created_at: { type: 'TIMESTAMP', notNull: true, default: pgm.func('current_timestamp') },
  });
};

exports.down = (pgm) => {
  pgm.dropColumns('categories', ['description', 'created_at']);
};
