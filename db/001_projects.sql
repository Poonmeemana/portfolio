-- Featured projects, one row per card on the site.
create table projects (
  id         int generated always as identity primary key,
  slug       text not null unique,
  title      text not null,
  summary    text not null,
  role       text,
  repo_url   text,
  live_url   text,
  sort_order int not null
);

-- No policies yet: the public API sees no rows.
alter table projects enable row level security;
