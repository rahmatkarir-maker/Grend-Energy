-- ==============================================================================
-- GREEN ENERGY - SUPABASE DATABASE MIGRATION 002: FUNCTIONS, TRIGGERS & SEQUENCES
-- Auto code generation for customer, lead, quotation, order, invoice, payment, project
-- ==============================================================================

-- 1. Helper trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to relevant tables
DO $$
DECLARE
    t text;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' 
          AND column_name = 'updated_at'
    LOOP
        EXECUTE format('DROP TRIGGER IF EXISTS trg_update_updated_at ON %I;', t);
        EXECUTE format('CREATE TRIGGER trg_update_updated_at BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();', t);
    END LOOP;
END;
$$;

-- 2. SEQUENCES FOR UNIQUE DOCUMENT NUMBERING
CREATE SEQUENCE IF NOT EXISTS seq_customer_code START 1001;
CREATE SEQUENCE IF NOT EXISTS seq_lead_code START 1001;
CREATE SEQUENCE IF NOT EXISTS seq_quotation_number START 1001;
CREATE SEQUENCE IF NOT EXISTS seq_order_number START 1001;
CREATE SEQUENCE IF NOT EXISTS seq_invoice_number START 1001;
CREATE SEQUENCE IF NOT EXISTS seq_payment_number START 1001;
CREATE SEQUENCE IF NOT EXISTS seq_project_number START 1001;
CREATE SEQUENCE IF NOT EXISTS seq_technician_code START 101;

-- 3. FUNCTIONS TO GENERATE CODES
CREATE OR REPLACE FUNCTION generate_customer_code()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.customer_code IS NULL OR NEW.customer_code = '' THEN
        NEW.customer_code := 'CUST-' || TO_CHAR(NOW(), 'YYYYMM') || '-' || LPAD(nextval('seq_customer_code')::text, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_lead_code()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.lead_code IS NULL OR NEW.lead_code = '' THEN
        NEW.lead_code := 'LEAD-' || TO_CHAR(NOW(), 'YYYYMM') || '-' || LPAD(nextval('seq_lead_code')::text, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_quotation_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.quotation_number IS NULL OR NEW.quotation_number = '' THEN
        NEW.quotation_number := 'QUO-' || TO_CHAR(NOW(), 'YYYYMM') || '-' || LPAD(nextval('seq_quotation_number')::text, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
        NEW.order_number := 'ORD-' || TO_CHAR(NOW(), 'YYYYMM') || '-' || LPAD(nextval('seq_order_number')::text, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_invoice_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.invoice_number IS NULL OR NEW.invoice_number = '' THEN
        NEW.invoice_number := 'INV-' || TO_CHAR(NOW(), 'YYYYMM') || '-' || LPAD(nextval('seq_invoice_number')::text, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_payment_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.payment_number IS NULL OR NEW.payment_number = '' THEN
        NEW.payment_number := 'PAY-' || TO_CHAR(NOW(), 'YYYYMM') || '-' || LPAD(nextval('seq_payment_number')::text, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_project_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.project_number IS NULL OR NEW.project_number = '' THEN
        NEW.project_number := 'PRJ-' || TO_CHAR(NOW(), 'YYYYMM') || '-' || LPAD(nextval('seq_project_number')::text, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_technician_code()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.technician_code IS NULL OR NEW.technician_code = '' THEN
        NEW.technician_code := 'TECH-' || LPAD(nextval('seq_technician_code')::text, 3, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach document numbering triggers
DROP TRIGGER IF EXISTS trg_customer_code ON customers;
CREATE TRIGGER trg_customer_code BEFORE INSERT ON customers FOR EACH ROW EXECUTE FUNCTION generate_customer_code();

DROP TRIGGER IF EXISTS trg_lead_code ON leads;
CREATE TRIGGER trg_lead_code BEFORE INSERT ON leads FOR EACH ROW EXECUTE FUNCTION generate_lead_code();

DROP TRIGGER IF EXISTS trg_quotation_number ON quotations;
CREATE TRIGGER trg_quotation_number BEFORE INSERT ON quotations FOR EACH ROW EXECUTE FUNCTION generate_quotation_number();

DROP TRIGGER IF EXISTS trg_order_number ON orders;
CREATE TRIGGER trg_order_number BEFORE INSERT ON orders FOR EACH ROW EXECUTE FUNCTION generate_order_number();

DROP TRIGGER IF EXISTS trg_invoice_number ON invoices;
CREATE TRIGGER trg_invoice_number BEFORE INSERT ON invoices FOR EACH ROW EXECUTE FUNCTION generate_invoice_number();

DROP TRIGGER IF EXISTS trg_payment_number ON payments;
CREATE TRIGGER trg_payment_number BEFORE INSERT ON payments FOR EACH ROW EXECUTE FUNCTION generate_payment_number();

DROP TRIGGER IF EXISTS trg_project_number ON projects;
CREATE TRIGGER trg_project_number BEFORE INSERT ON projects FOR EACH ROW EXECUTE FUNCTION generate_project_number();

DROP TRIGGER IF EXISTS trg_technician_code ON technicians;
CREATE TRIGGER trg_technician_code BEFORE INSERT ON technicians FOR EACH ROW EXECUTE FUNCTION generate_technician_code();

-- 4. PROFILE CREATION ON NEW AUTH USER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, email, role)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', 'Pelanggan Green Energy'),
        NEW.email,
        'customer'
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
