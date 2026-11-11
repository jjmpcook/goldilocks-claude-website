-- Undo 20261111120000_create_hotel_photos_bucket.sql.
-- Empty the bucket first (Storage > hotel-photos > select all > delete), and
-- only after the website has gone back to signed URLs from listing-media.

delete from storage.buckets where id = 'hotel-photos';
