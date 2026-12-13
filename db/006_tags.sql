-- 006: tags, and which project uses which tag.
--
-- One project has many tags, and one tag (like Next.js) belongs to many projects.
-- That is a MANY-TO-MANY relationship, and it needs a third table in the middle:
--
--   projects  <--  project_tags  -->  tags

create table if not exists tags (
  id   int generated always as identity primary key,
  name text not null unique -- each tag is stored once
);

-- Each row means "this project uses this tag".
create table if not exists project_tags (
  -- on delete cascade = if the project is deleted, its rows here are deleted too
  project_id int not null references projects (id) on delete cascade,
  tag_id     int not null references tags (id) on delete cascade,
  sort_order int not null, -- order of the tags on the card
  primary key (project_id, tag_id) -- the same pair cannot appear twice
);

alter table tags enable row level security;
alter table project_tags enable row level security;

insert into tags (name)
values
  ('Next.js'),
  ('FastAPI'),
  ('PostgreSQL'),
  ('Gemini API'),
  ('iCloud CalDAV'),
  ('TanStack'),
  ('React'),
  ('Express'),
  ('MongoDB'),
  ('LLM API'),
  ('SQL Server'),
  ('MCP'),
  ('Swift'),
  ('SwiftUI'),
  ('Figma'),
  ('Edge Impulse'),
  ('Arduino C++'),
  ('LoRa'),
  ('ESP32'),
  ('Python'),
  ('Tkinter'),
  ('Signal processing')
on conflict (name) do nothing;

-- Link them. We write names because they are easy to read;
-- the two JOINs turn each name into its id.
insert into project_tags (project_id, tag_id, sort_order)
select p.id, t.id, v.sort_order
from (values
  ('talkendar', 'Next.js', 1),
  ('talkendar', 'FastAPI', 2),
  ('talkendar', 'PostgreSQL', 3),
  ('talkendar', 'Gemini API', 4),
  ('talkendar', 'iCloud CalDAV', 5),
  ('talkendar', 'TanStack', 6),
  ('mr-cheffy', 'React', 1),
  ('mr-cheffy', 'Express', 2),
  ('mr-cheffy', 'MongoDB', 3),
  ('mr-cheffy', 'LLM API', 4),
  ('mr-cheffy', 'TanStack', 5),
  ('inventory-system', 'Next.js', 1),
  ('inventory-system', 'FastAPI', 2),
  ('inventory-system', 'SQL Server', 3),
  ('inventory-system', 'MCP', 4),
  ('inventory-system', 'TanStack', 5),
  ('xbeat', 'Swift', 1),
  ('xbeat', 'SwiftUI', 2),
  ('xbeat', 'Figma', 3),
  ('forestguard', 'Edge Impulse', 1),
  ('forestguard', 'Arduino C++', 2),
  ('forestguard', 'LoRa', 3),
  ('forestguard', 'ESP32', 4),
  ('melody-cipher', 'Python', 1),
  ('melody-cipher', 'Tkinter', 2),
  ('melody-cipher', 'Signal processing', 3)
) as v (project_slug, tag_name, sort_order)  -- v = a temporary table made from the list above
join projects as p on p.slug = v.project_slug -- find the project with this slug
join tags     as t on t.name = v.tag_name     -- find the tag with this name
on conflict (project_id, tag_id) do nothing;
