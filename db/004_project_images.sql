-- 004: add image columns to projects, then fill them in.

alter table projects
  add column if not exists image_src      text,
  add column if not exists image_alt      text,
  add column if not exists image_position text; -- which part stays visible when the card crops it

-- UPDATE changes rows that already exist.
-- "where" picks which row. Without it, EVERY row would be changed.
update projects
set image_src      = '/images/talkendar.png',
    image_alt      = 'Talkendar: typing ''call with Ann tmr 9:15'' shows a preview for Fri 11 Dec, 09:15–10:15, with a choice of calendars and Save',
    image_position = 'top'
where slug = 'talkendar';

update projects
set image_src      = '/images/mr-cheffy.png',
    image_alt      = 'Mr.cheffy: ingredient search with Find Recipe and Create with AI buttons, above recipe cards',
    image_position = 'top'
where slug = 'mr-cheffy';

update projects
set image_src      = '/images/inventory-system.png',
    image_alt      = 'Inventory System dashboard: product count, stock value and low-stock alerts above a product table',
    image_position = 'top'
where slug = 'inventory-system';

update projects
set image_src      = '/images/xbeat.png',
    image_alt      = 'XBEAT iOS app: a running plan split into segments with cadence and breathing ratio',
    image_position = '50% 12%'
where slug = 'xbeat';

update projects
set image_src      = '/images/forest-guard.png',
    image_alt      = 'ForestGuard solar-powered sensor node with its circuit box open, and a LINE alert reading “Chainsaw detected”',
    image_position = null
where slug = 'forestguard';

update projects
set image_src      = '/images/soundtoword.png',
    image_alt      = 'Melody Cipher desktop app with buttons to decode, stop and reset the message',
    image_position = 'top'
where slug = 'melody-cipher';
