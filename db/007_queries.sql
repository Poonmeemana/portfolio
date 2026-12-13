-- 007: queries to learn from. They only read, so they cannot break anything.
-- Highlight ONE query at a time in the SQL Editor and press Run.

-- 1) JOIN: each achievement with the project it came from.
--    "a" and "p" are short names (aliases) for the tables.
--    JOIN keeps only achievements that HAVE a project: 2 rows.
select a.title as achievement, p.title as project
from achievements as a
join projects as p on p.id = a.project_id;

-- 2) LEFT JOIN: keep EVERY achievement, even with no project: 17 rows.
--    Where there is no project, the project column is NULL.
select a.title as achievement, p.title as project
from achievements as a
left join projects as p on p.id = a.project_id
order by a.sort_order;

-- 3) Many-to-many: every project with its tags, one row per tag.
--    Two JOINs, because we walk through the middle table.
select p.title, t.name as tag
from projects as p
join project_tags as pt on pt.project_id = p.id
join tags as t on t.id = pt.tag_id
order by p.sort_order, pt.sort_order;

-- 4) GROUP BY: how many projects use each tag?
--    GROUP BY puts rows with the same tag together; count(*) counts each group.
select t.name, count(*) as project_count
from tags as t
join project_tags as pt on pt.tag_id = t.id
group by t.name
order by project_count desc, t.name;

-- 5) HAVING: only tags used by 2 or more projects.
--    WHERE filters rows BEFORE grouping; HAVING filters groups AFTER.
select t.name, count(*) as project_count
from tags as t
join project_tags as pt on pt.tag_id = t.id
group by t.name
having count(*) >= 2
order by project_count desc, t.name;

-- 6) What the website needs: one row per project, with its tags as a list.
--    array_agg collects many rows into one list.
select p.slug, p.title, array_agg(t.name order by pt.sort_order) as tags
from projects as p
join project_tags as pt on pt.project_id = p.id
join tags as t on t.id = pt.tag_id
group by p.id -- one group per project
order by p.sort_order;
