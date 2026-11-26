-- ==============================================================================
-- GREEN ENERGY - SUPABASE DATABASE MIGRATION 004: STORAGE BUCKETS & POLICIES
-- Buckets: product-images, package-images, article-images, customer-documents,
-- payment-proofs, survey-documents, project-documents, company-assets
-- ==============================================================================

-- Create Storage Buckets
INSERT INTO storage.buckets (id, name, public) VALUES
('product-images', 'product-images', true),
('package-images', 'package-images', true),
('article-images', 'article-images', true),
('company-assets', 'company-assets', true),
('customer-documents', 'customer-documents', false),
('payment-proofs', 'payment-proofs', false),
('survey-documents', 'survey-documents', false),
('project-documents', 'project-documents', false)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: Public read for public buckets
CREATE POLICY "Public read for public buckets"
ON storage.objects FOR SELECT
USING (bucket_id IN ('product-images', 'package-images', 'article-images', 'company-assets'));

-- Storage RLS: Staff can upload to public buckets
CREATE POLICY "Staff upload to public buckets"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id IN ('product-images', 'package-images', 'article-images', 'company-assets')
    AND auth.get_user_role() IN ('super_admin', 'admin', 'sales')
);

-- Storage RLS: Customer can upload payment proofs and customer documents
CREATE POLICY "Customer upload documents and proofs"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id IN ('customer-documents', 'payment-proofs')
    AND auth.uid() IS NOT NULL
);

-- Storage RLS: Customer can read their own uploaded payment proofs / documents
CREATE POLICY "Customer read their own uploads"
ON storage.objects FOR SELECT
USING (
    bucket_id IN ('customer-documents', 'payment-proofs')
    AND (auth.uid() = owner OR auth.get_user_role() IN ('super_admin', 'admin', 'finance', 'sales'))
);

-- Storage RLS: Project documents & survey documents accessible to PM, Tech, Admin
CREATE POLICY "Staff access project and survey documents"
ON storage.objects FOR ALL
USING (
    bucket_id IN ('survey-documents', 'project-documents')
    AND auth.get_user_role() IN ('super_admin', 'admin', 'project_manager', 'technician')
);
