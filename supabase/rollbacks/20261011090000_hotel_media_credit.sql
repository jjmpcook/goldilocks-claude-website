-- Rollback for 20261011090000_hotel_media_credit.sql (deletes all photo credits).
alter table public.hotel_media drop column if exists credit;
