-- Adds the admin role to a database made before 2026-12-21. Run once, BEFORE deploying the
-- Worker that reads it. New databases get this column from schema.sql.
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'player';

-- To make someone an admin, they create a normal account on the site first, then:
--   UPDATE users SET role = 'admin' WHERE id = <their id>;
