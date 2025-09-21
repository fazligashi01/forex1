create extension if not exists pgcrypto;

create table clients (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  created_at timestamptz default now()
);

create table invoices (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id),
  items jsonb,
  total numeric,
  created_at timestamptz default now()
);

create table estimates (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id),
  items jsonb,
  total numeric,
  reminder_date timestamptz,
  reminded boolean default false,
  created_at timestamptz default now()
);
