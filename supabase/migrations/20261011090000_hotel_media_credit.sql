-- Goldilocks List: separate photo credits from photo captions.
-- caption = what the photo shows ("Two queens: the kids' side")
-- credit  = who supplied it ("Photo courtesy of Pavillon de la Reine"), shown smaller.
-- Safe to run more than once. Changes no existing data.

alter table public.hotel_media add column if not exists credit text;
