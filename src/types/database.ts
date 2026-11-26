export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole =
  | 'super_admin'
  | 'admin'
  | 'sales'
  | 'finance'
  | 'project_manager'
  | 'technician'
  | 'customer'

export interface Profile {
  id: string
  role: UserRole
  full_name: string
  email: string
  phone: string | null
  avatar_url: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  status: 'active' | 'inactive'
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface Product {
  id: string
  category_id: string | null
  sku: string
  name: string
  slug: string
  description: string | null
  brand: string
  capacity: number | null
  capacity_unit: string
  price: number
  discount_price: number | null
  stock: number
  warranty_period: string
  specifications: Record<string, string | number | boolean>
  image_url: string | null
  status: 'active' | 'inactive' | 'archived'
  featured: boolean
  created_at: string
  updated_at: string
  deleted_at: string | null
  category?: Category
}

export interface PackageItem {
  id: string
  package_id: string
  product_id: string | null
  quantity: number
  notes: string | null
  product?: Product
}

export interface Package {
  id: string
  name: string
  slug: string
  system_type: 'on_grid' | 'off_grid' | 'hybrid' | 'residential' | 'commercial' | 'industrial'
  description: string | null
  capacity_kwp: number
  estimated_production_kwh: number
  estimated_price: number
  installation_included: boolean
  warranty_description: string | null
  featured: boolean
  status: 'active' | 'inactive'
  created_at: string
  updated_at: string
  package_items?: PackageItem[]
}

export interface Customer {
  id: string
  user_id: string | null
  customer_code: string
  full_name: string
  email: string
  phone: string
  company_name: string | null
  customer_type: 'residential' | 'commercial' | 'industrial' | 'government' | 'education'
  address: string
  province: string | null
  city: string | null
  postal_code: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  customer_id: string | null
  lead_code: string
  source: string
  building_type: string
  electricity_capacity: string | null
  monthly_bill: number | null
  monthly_consumption: number | null
  solar_system_type: string
  estimated_capacity: number | null
  budget: number | null
  installation_address: string | null
  status: 'new' | 'contacted' | 'qualified' | 'survey_scheduled' | 'quotation_sent' | 'negotiation' | 'won' | 'lost'
  assigned_to: string | null
  notes: string | null
  created_at: string
  updated_at: string
  customer?: Customer
  assigned_profile?: Profile
}

export interface Consultation {
  id: string
  customer_id: string | null
  lead_id: string | null
  consultation_date: string | null
  consultation_type: 'online' | 'in_person' | 'phone' | 'whatsapp'
  subject: string
  message: string
  assigned_to: string | null
  status: 'pending' | 'scheduled' | 'completed' | 'cancelled'
  result: string | null
  created_at: string
  updated_at: string
  customer?: Customer
  assigned_profile?: Profile
}

export interface Survey {
  id: string
  lead_id: string
  customer_id: string
  scheduled_at: string
  surveyor_id: string | null
  address: string
  roof_area: number | null
  roof_orientation: string | null
  roof_condition: string | null
  shading_condition: string | null
  electrical_condition: string | null
  notes: string | null
  report_url: string | null
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
  created_at: string
  updated_at: string
  customer?: Customer
  surveyor?: Profile
}

export interface QuotationItem {
  id: string
  quotation_id: string
  product_id: string | null
  description: string
  quantity: number
  unit_price: number
  discount: number
  subtotal: number
  product?: Product
}

export interface Quotation {
  id: string
  quotation_number: string
  customer_id: string
  lead_id: string | null
  valid_until: string
  subtotal: number
  discount: number
  tax: number
  installation_cost: number
  other_cost: number
  grand_total: number
  terms_conditions: string | null
  status: 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired'
  created_by: string | null
  created_at: string
  updated_at: string
  customer?: Customer
  quotation_items?: QuotationItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string | null
  product_name_snapshot: string
  sku_snapshot: string
  quantity: number
  unit_price_snapshot: number
  subtotal: number
}

export interface Order {
  id: string
  order_number: string
  customer_id: string
  quotation_id: string | null
  order_date: string
  installation_address: string
  installation_type: string
  subtotal: number
  discount: number
  tax: number
  installation_cost: number
  grand_total: number
  payment_status: 'pending' | 'partial' | 'paid' | 'refunded'
  order_status: 'pending' | 'confirmed' | 'processing' | 'in_progress' | 'completed' | 'cancelled'
  notes: string | null
  created_at: string
  updated_at: string
  customer?: Customer
  order_items?: OrderItem[]
  quotation?: Quotation
}

export interface Invoice {
  id: string
  invoice_number: string
  order_id: string
  customer_id: string
  invoice_date: string
  due_date: string
  subtotal: number
  tax: number
  discount: number
  total: number
  status: 'unpaid' | 'partially_paid' | 'paid' | 'overdue' | 'cancelled'
  pdf_url: string | null
  created_at: string
  updated_at: string
  customer?: Customer
  order?: Order
}

export interface Payment {
  id: string
  payment_number: string
  order_id: string
  customer_id: string
  payment_method: 'bank_transfer' | 'credit_card' | 'e_wallet' | 'manual'
  payment_type: 'dp' | 'installment' | 'final_payment' | 'full'
  amount: number
  payment_date: string
  proof_url: string | null
  reference_number: string | null
  status: 'pending' | 'verified' | 'rejected' | 'refunded'
  verified_by: string | null
  verified_at: string | null
  notes: string | null
  created_at: string
  updated_at: string
  customer?: Customer
  order?: Order
  verified_profile?: Profile
}

export interface Project {
  id: string
  project_number: string
  order_id: string
  customer_id: string
  project_manager_id: string | null
  survey_date: string | null
  installation_start: string | null
  installation_end: string | null
  project_status: 'survey' | 'planning' | 'material_preparation' | 'installation' | 'testing' | 'commissioning' | 'handover' | 'completed' | 'on_hold' | 'cancelled'
  progress_percentage: number
  installation_address: string
  notes: string | null
  created_at: string
  updated_at: string
  customer?: Customer
  order?: Order
  project_manager?: Profile
}

export interface ProjectUpdate {
  id: string
  project_id: string
  updated_by: string | null
  progress_percentage: number
  description: string
  photo_urls: string[]
  created_at: string
  updater?: Profile
}

export interface Technician {
  id: string
  user_id: string | null
  technician_code: string
  full_name: string
  phone: string
  email: string
  specialization: string
  status: 'active' | 'busy' | 'inactive'
  created_at: string
  updated_at: string
}

export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  thumbnail_url: string | null
  category_id: string | null
  author_id: string | null
  status: 'draft' | 'published' | 'archived'
  meta_title: string | null
  meta_description: string | null
  published_at: string | null
  created_at: string
  updated_at: string
}

export interface Testimonial {
  id: string
  customer_name: string
  company_name: string | null
  customer_photo: string | null
  testimonial: string
  rating: number
  project_type: string | null
  status: 'active' | 'inactive'
  created_at: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string | null
  image_url: string
  button_text: string | null
  button_url: string | null
  position: string
  status: 'active' | 'inactive'
  start_date: string | null
  end_date: string | null
  created_at: string
  updated_at: string
}
