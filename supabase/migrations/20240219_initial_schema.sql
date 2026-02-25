-- PANELMIND AI: Initial Schema for Control Panel ERP

-- Enable Extensions
create extension if not exists "uuid-ossp";

-- Clients Table
create table if not exists clients (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    industry text,
    credit_limit decimal(12, 2) default 0.00,
    payment_terms text,
    past_order_value decimal(12, 2) default 0.00,
    risk_score decimal(5, 2) default 0.00,
    created_at timestamp with time zone default now(),
    updated_at timestamp with time zone default now()
);

-- Components Table (Inventory)
create table if not exists components (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    category text, -- Switchgear, Enclosures, Copper, etc.
    supplier text,
    lead_time_days integer default 7,
    current_stock decimal(10, 2) default 0.00,
    reorder_level decimal(10, 2) default 0.00,
    historical_price decimal(10, 2) default 0.00,
    unit text default 'pcs', -- pcs, meters, kg
    created_at timestamp with time zone default now(),
    updated_at timestamp with time zone default now()
);

-- Projects Table
create table if not exists projects (
    id uuid primary key default uuid_generate_v4(),
    client_id uuid references clients(id),
    name text not null,
    panel_type text,
    project_value decimal(12, 2) default 0.00,
    expected_delivery_date date,
    status text default 'Design', -- Design, BOM, Procurement, Assembly, Wiring, Testing, Dispatch, Installation
    margin decimal(5, 2) default 0.00,
    copper_used_kg decimal(10, 2) default 0.00,
    created_at timestamp with time zone default now(),
    updated_at timestamp with time zone default now()
);

-- BOM Templates (Standardized bills of materials)
create table if not exists bom_templates (
    id uuid primary key default uuid_generate_v4(),
    panel_type text unique not null,
    description text,
    base_margin decimal(5, 2) default 20.00,
    created_at timestamp with time zone default now()
);

-- BOM Items (Items linked to a project's BOM)
create table if not exists bom_items (
    id uuid primary key default uuid_generate_v4(),
    project_id uuid references projects(id) on delete cascade,
    component_id uuid references components(id),
    quantity decimal(10, 2) not null,
    unit_price decimal(10, 2) not null,
    created_at timestamp with time zone default now()
);

-- Inventory Transactions
create table if not exists inventory_transactions (
    id uuid primary key default uuid_generate_v4(),
    component_id uuid references components(id),
    quantity decimal(10, 2) not null,
    type text not null check (type in ('IN', 'OUT')),
    reference_id uuid, -- Link to order or project
    transaction_date timestamp with time zone default now()
);

-- Sales History
create table if not exists sales_history (
    id uuid primary key default uuid_generate_v4(),
    project_id uuid references projects(id),
    client_id uuid references clients(id),
    order_date date not null,
    revenue decimal(12, 2) not null,
    margin decimal(5, 2) not null,
    copper_used_kg decimal(10, 2),
    industry text
);

-- AI Forecasts
create table if not exists ai_forecasts (
    id uuid primary key default uuid_generate_v4(),
    month date not null,
    panel_type text,
    predicted_panel_demand decimal(10, 2),
    predicted_component_demand decimal(10, 2),
    predicted_revenue decimal(12, 2),
    model_name text,
    created_at timestamp with time zone default now()
);

-- RLS Policies (Basic structure)
alter table clients enable row level security;
alter table components enable row level security;
alter table projects enable row level security;
alter table bom_items enable row level security;
alter table inventory_transactions enable row level security;
alter table sales_history enable row level security;
alter table ai_forecasts enable row level security;

-- Add updated_at trigger logic (Simplified for SQL)
-- In Supabase, this is usually handled via triggers.
