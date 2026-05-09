exports.up = (pgm) => {
  pgm.createTable('applications', {
    id: { type: 'VARCHAR(50)', primaryKey: true },
    user_id: { type: 'VARCHAR(50)', notNull: true, references: '"users"', onDelete: 'cascade' },
    job_id: { type: 'VARCHAR(50)', notNull: true, references: '"jobs"', onDelete: 'cascade' },
    status: { type: 'TEXT', notNull: true, default: 'pending' },
  });
};
exports.down = (pgm) => { pgm.dropTable('applications'); };