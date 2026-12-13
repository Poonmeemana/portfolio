-- 003: the achievements table, one row per card on the Achievements page.

-- "if not exists" = skip this if you already created the table earlier.
create table if not exists achievements (
  id         int generated always as identity primary key, -- the database makes the number
  slug       text not null unique,  -- short name, e.g. 'posn-camp-2'; no two rows can share it
  title      text not null,         -- not null = must have a value
  organizer  text not null,
  badge      text,                  -- no "not null" = may be empty (NULL)
  date       text,                  -- text, not date: some are only a year, like '2024'
  summary    text not null,
  project_id int references projects (id), -- FOREIGN KEY: must be the id of a real project, or NULL
  sort_order int not null           -- position on the page, 1 = first
);

-- "alter table ... add column" changes a table that already exists.
alter table achievements
  add column if not exists scale          text,
  add column if not exists link           text,
  -- text[] = a list of texts in one cell. default '{}' = an empty list.
  add column if not exists role           text[] not null default '{}',
  add column if not exists learned        text[] not null default '{}',
  -- Only the path is stored. The image files stay in /public/images.
  add column if not exists image_src      text,
  add column if not exists image_alt      text,
  add column if not exists image_position text;

-- RLS on + no policy = the public API cannot read or change any row.
alter table achievements enable row level security;
