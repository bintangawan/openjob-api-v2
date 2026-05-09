exports.up = (pgm) => {
  pgm.createTable('bookmarks', {
    id: { type: 'VARCHAR(50)', primaryKey: true },
    user_id: { type: 'VARCHAR(50)', notNull: true, references: '"users"', onDelete: 'cascade' },
    job_id: { type: 'VARCHAR(50)', notNull: true, references: '"jobs"', onDelete: 'cascade' },
  });
  pgm.addConstraint('bookmarks', 'unique_user_job', {
  unique: ['user_id', 'job_id'],
});
};
exports.down = (pgm) => { pgm.dropTable('bookmarks'); };