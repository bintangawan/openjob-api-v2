exports.up = (pgm) => {
  pgm.addColumns('companies', {
    user_id: { type: 'VARCHAR(50)', references: '"users"', onDelete: 'SET NULL' },
    created_at: { type: 'TIMESTAMP', notNull: true, default: pgm.func('current_timestamp') },
  });
};

exports.down = (pgm) => {
  pgm.dropColumns('companies', ['user_id', 'created_at']);
};
