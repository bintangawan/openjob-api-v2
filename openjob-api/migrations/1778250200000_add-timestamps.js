exports.up = (pgm) => {
  pgm.addColumns('applications', {
    created_at: { type: 'TIMESTAMP', notNull: true, default: pgm.func('current_timestamp') },
  });
  pgm.addColumns('bookmarks', {
    created_at: { type: 'TIMESTAMP', notNull: true, default: pgm.func('current_timestamp') },
  });
  pgm.addColumns('jobs', {
    created_at: { type: 'TIMESTAMP', notNull: true, default: pgm.func('current_timestamp') },
  });
};

exports.down = (pgm) => {
  pgm.dropColumns('applications', ['created_at']);
  pgm.dropColumns('bookmarks', ['created_at']);
  pgm.dropColumns('jobs', ['created_at']);
};
