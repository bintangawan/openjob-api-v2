exports.up = (pgm) => {
  pgm.dropTable('documents', { ifExists: true, cascade: true });
  pgm.createTable('documents', {
    id: { type: 'VARCHAR(50)', primaryKey: true },
    user_id: { type: 'VARCHAR(50)', notNull: true, references: '"users"', onDelete: 'cascade' },
    filename: { type: 'VARCHAR(255)', notNull: true },
    original_name: { type: 'VARCHAR(255)', notNull: true },
    size: { type: 'INTEGER', notNull: true },
    created_at: { type: 'TIMESTAMP', notNull: true, default: pgm.func('current_timestamp') },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('documents');
};
