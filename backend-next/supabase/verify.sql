-- Chạy sau khi triển khai để chụp minh chứng CSDL
select count(*) as total_products from public.products;
select id, slug, name, price, available from public.products order by id;
select count(*) as total_contacts from public.contacts;
select id, full_name, email, subject, status, created_at
from public.contacts
order by created_at desc
limit 20;
