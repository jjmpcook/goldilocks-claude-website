-- Read-only review queue. Unknown does not mean shared, and request-only is not guaranteed.
select h.name as hotel, h.slug as hotel_slug, r.slug as room_slug,
  r.room_type, r.max_occupancy, r.beds, r.description,
  r.connecting_status, r.connection_guarantee,
  r.enclosed_bedrooms, r.additional_sleeping_spaces
from public.room_options r join public.hotels h on h.id = r.hotel_id
where r.enclosed_bedrooms is null
   or (r.enclosed_bedrooms = 1 and r.additional_sleeping_spaces is null)
   or r.connecting_status = 'unknown'
   or (r.connecting_status = 'connecting' and r.connection_guarantee = 'unknown')
order by h.name, r.sort_order;
