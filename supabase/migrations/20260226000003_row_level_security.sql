-- ==============================================================================
-- GREEN ENERGY - SUPABASE DATABASE MIGRATION 003: ROW LEVEL SECURITY POLICIES
-- Complete security enforcement across all public, customer, and admin roles
-- ==============================================================================

-- 1. Helper function to get current user role without recursive RLS
CREATE OR REPLACE FUNCTION auth.get_user_role()
RETURNS VARCHAR AS $$
    SELECT role FROM public.profiles WHERE id = auth.uid() LIMIT 1;
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp;

-- Enable RLS on all relevant tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE package_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;
ALTER TABLE surveys ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE technicians ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_technicians ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE article_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- PROFILES POLICIES
-- ==========================================
CREATE POLICY "Public profiles are viewable by authenticated users" 
    ON profiles FOR SELECT 
    USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update their own profile" 
    ON profiles FOR UPDATE 
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id AND role = (SELECT role FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Admins have full access to profiles" 
    ON profiles FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin'));

-- ==========================================
-- PUBLIC / CATALOG POLICIES
-- ==========================================
-- Categories
CREATE POLICY "Public can view active categories" 
    ON categories FOR SELECT 
    USING (status = 'active' AND deleted_at IS NULL);

CREATE POLICY "Admins can manage categories" 
    ON categories FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin'));

-- Products
CREATE POLICY "Public can view active products" 
    ON products FOR SELECT 
    USING (status = 'active' AND deleted_at IS NULL);

CREATE POLICY "Admins can manage products" 
    ON products FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

-- Product Images
CREATE POLICY "Public can view product images" 
    ON product_images FOR SELECT 
    USING (true);

CREATE POLICY "Admins can manage product images" 
    ON product_images FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin'));

-- Packages & Items
CREATE POLICY "Public can view active packages" 
    ON packages FOR SELECT 
    USING (status = 'active');

CREATE POLICY "Admins can manage packages" 
    ON packages FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

CREATE POLICY "Public can view package items" 
    ON package_items FOR SELECT 
    USING (true);

CREATE POLICY "Admins can manage package items" 
    ON package_items FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

-- Articles & Article Categories
CREATE POLICY "Public can view published articles" 
    ON articles FOR SELECT 
    USING (status = 'published');

CREATE POLICY "Staff can manage articles" 
    ON articles FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

CREATE POLICY "Public can view article categories" 
    ON article_categories FOR SELECT 
    USING (true);

CREATE POLICY "Staff can manage article categories" 
    ON article_categories FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin'));

-- Testimonials & Banners
CREATE POLICY "Public can view active testimonials" 
    ON testimonials FOR SELECT 
    USING (status = 'active');

CREATE POLICY "Staff can manage testimonials" 
    ON testimonials FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin'));

CREATE POLICY "Public can view active banners" 
    ON banners FOR SELECT 
    USING (status = 'active');

CREATE POLICY "Staff can manage banners" 
    ON banners FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin'));

-- Settings
CREATE POLICY "Public can view general settings" 
    ON settings FOR SELECT 
    USING (true);

CREATE POLICY "Admins can manage settings" 
    ON settings FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin'));

-- ==========================================
-- CUSTOMERS & LEADS POLICIES
-- ==========================================
-- Customers
CREATE POLICY "Customers can view their own record" 
    ON customers FOR SELECT 
    USING (user_id = auth.uid() OR auth.get_user_role() IN ('super_admin', 'admin', 'sales', 'finance', 'project_manager'));

CREATE POLICY "Customers can update their own contact info" 
    ON customers FOR UPDATE 
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Public and users can insert customer record" 
    ON customers FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Staff can manage customers" 
    ON customers FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

-- Leads & Consultations
CREATE POLICY "Public can insert leads (consultation requests)" 
    ON leads FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Customers can view their own leads" 
    ON leads FOR SELECT 
    USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()) OR auth.get_user_role() IN ('super_admin', 'admin', 'sales', 'project_manager'));

CREATE POLICY "Sales and Admin can manage leads" 
    ON leads FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

CREATE POLICY "Public and Customers can insert consultations" 
    ON consultations FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Customers can view their own consultations" 
    ON consultations FOR SELECT 
    USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()) OR auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

CREATE POLICY "Staff can manage consultations" 
    ON consultations FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

-- Surveys
CREATE POLICY "Customers can view their own surveys" 
    ON surveys FOR SELECT 
    USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()) OR auth.get_user_role() IN ('super_admin', 'admin', 'sales', 'project_manager', 'technician'));

CREATE POLICY "Staff can manage surveys" 
    ON surveys FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales', 'project_manager', 'technician'));

-- ==========================================
-- TRANSACTIONS: QUOTATIONS, ORDERS, INVOICES, PAYMENTS
-- ==========================================
-- Quotations
CREATE POLICY "Customers can view their own quotations" 
    ON quotations FOR SELECT 
    USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()) OR auth.get_user_role() IN ('super_admin', 'admin', 'sales', 'finance', 'project_manager'));

CREATE POLICY "Customers can accept or reject their quotations" 
    ON quotations FOR UPDATE 
    USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()))
    WITH CHECK (status IN ('accepted', 'rejected'));

CREATE POLICY "Staff can manage quotations" 
    ON quotations FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

CREATE POLICY "Customers and staff can view quotation items" 
    ON quotation_items FOR SELECT 
    USING (true);

CREATE POLICY "Staff can manage quotation items" 
    ON quotation_items FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales'));

-- Orders
CREATE POLICY "Customers can view their own orders" 
    ON orders FOR SELECT 
    USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()) OR auth.get_user_role() IN ('super_admin', 'admin', 'sales', 'finance', 'project_manager'));

CREATE POLICY "Staff can manage orders" 
    ON orders FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales', 'finance', 'project_manager'));

CREATE POLICY "Customers and staff can view order items" 
    ON order_items FOR SELECT 
    USING (true);

CREATE POLICY "Staff can manage order items" 
    ON order_items FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'sales', 'finance'));

-- Invoices
CREATE POLICY "Customers can view their own invoices" 
    ON invoices FOR SELECT 
    USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()) OR auth.get_user_role() IN ('super_admin', 'admin', 'sales', 'finance'));

CREATE POLICY "Finance and Admin can manage invoices" 
    ON invoices FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'finance'));

-- Payments
CREATE POLICY "Customers can view their own payments" 
    ON payments FOR SELECT 
    USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()) OR auth.get_user_role() IN ('super_admin', 'admin', 'finance'));

CREATE POLICY "Customers can submit payment proof" 
    ON payments FOR INSERT 
    WITH CHECK (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()) AND status = 'pending');

CREATE POLICY "Finance and Admin can manage and verify payments" 
    ON payments FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'finance'));

-- ==========================================
-- PROJECTS & TECHNICIANS
-- ==========================================
CREATE POLICY "Customers can view their own projects" 
    ON projects FOR SELECT 
    USING (customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid()) OR auth.get_user_role() IN ('super_admin', 'admin', 'project_manager', 'technician', 'sales'));

CREATE POLICY "Project managers and admin can manage projects" 
    ON projects FOR ALL 
    USING (auth.get_user_role() IN ('super_admin', 'admin', 'project_manager'));

CREATE POLICY "Staff can view project updates" 
    ON project_updates FOR SELECT 
    USING (true);

CREATE POLICY "PM and Technicians can create project updates" 
    ON project_updates FOR INSERT 
    WITH CHECK (auth.get_user_role() IN ('super_admin', 'admin', 'project_manager', 'technician'));

CREATE POLICY "Staff can view technicians" 
    ON technicians FOR SELECT 
    USING (auth.uid() IS NOT NULL);

CREATE POLICY "Staff can view project technicians" 
    ON project_technicians FOR SELECT 
    USING (auth.uid() IS NOT NULL);

-- ==========================================
-- NOTIFICATIONS & AUDIT LOGS
-- ==========================================
CREATE POLICY "Users can view their own notifications" 
    ON notifications FOR SELECT 
    USING (user_id = auth.uid());

CREATE POLICY "Users can mark their notifications as read" 
    ON notifications FOR UPDATE 
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Super admin and admin can view audit logs" 
    ON audit_logs FOR SELECT 
    USING (auth.get_user_role() IN ('super_admin', 'admin'));
