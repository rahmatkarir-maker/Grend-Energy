-- ==============================================================================
-- GREEN ENERGY - SUPABASE DATABASE SEED DATA
-- Default roles, master settings, product categories, initial products, packages,
-- and demonstration data.
-- ==============================================================================

-- 1. ROLES
INSERT INTO roles (id, name, description) VALUES
('super_admin', 'Super Administrator', 'Akses penuh ke seluruh sistem, audit log, dan hak otorisasi'),
('admin', 'Administrator', 'Pengelolaan data operasional harian dan pengguna sistem'),
('sales', 'Sales Specialist', 'Pengelolaan leads, konsultasi, survei, dan pembuatan quotation'),
('finance', 'Finance & Accounting', 'Pengelolaan tagihan invoice, verifikasi pembayaran, dan laporan keuangan'),
('project_manager', 'Project Manager', 'Pengelolaan proyek instalasi, jadwal teknisi, dan serah terima'),
('technician', 'Field Technician', 'Pelaksanaan instalasi di lapangan, pengunggahan foto dan progres'),
('customer', 'Customer', 'Pelanggan retail atau bisnis yang mengajukan pemesanan dan memantau proyek')
ON CONFLICT (id) DO NOTHING;

-- 2. SETTINGS
INSERT INTO settings (key, value, description) VALUES
('company_profile', '{
    "name": "GREEN ENERGY INDONESIA",
    "tagline": "Masa Depan Energi Bersih Dimulai dari Atap Anda",
    "email": "contact@greenenergy.id",
    "phone": "+62 21 8899 7700",
    "whatsapp": "6285352479910",
    "address": "Green Energy Tower Lt. 12, Jl. Sudirman Kav. 55, Jakarta Selatan 12190",
    "currency": "IDR",
    "timezone": "Asia/Jakarta"
}'::jsonb, 'Profil dan kontak resmi perusahaan'),
('tax_settings', '{
    "vat_percentage": 11,
    "apply_vat": true
}'::jsonb, 'Pengaturan PPN transaksi'),
('calculator_parameters', '{
    "peak_sun_hours": 4.5,
    "performance_ratio": 0.80,
    "standard_panel_wp": 550,
    "average_tariff_per_kwh": 1444.70,
    "cost_per_kwp_estimate": 14000000
}'::jsonb, 'Parameter kalkulator solar PLTS')
ON CONFLICT (key) DO NOTHING;

-- 3. PRODUCT CATEGORIES
INSERT INTO categories (id, name, slug, description, image_url, status) VALUES
('c0000001-0000-0000-0000-000000000001', 'Solar Panel', 'solar-panel', 'Modul panel surya Monocrystalline & Polycrystalline efisiensi tinggi', 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80', 'active'),
('c0000001-0000-0000-0000-000000000002', 'Solar Inverter', 'solar-inverter', 'Inverter On-Grid, Off-Grid, dan Hybrid dengan MPPT cerdas', 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=800&q=80', 'active'),
('c0000001-0000-0000-0000-000000000003', 'Energy Storage & Battery', 'energy-storage-battery', 'Baterai Lithium LiFePO4 tahan lama untuk penyimpanan energi mandiri', 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80', 'active'),
('c0000001-0000-0000-0000-000000000004', 'Mounting & Accessories', 'mounting-accessories', 'Rel aluminium anti-karat, kabel solar PV, dan MCB proteksi surya', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', 'active')
ON CONFLICT (id) DO NOTHING;

-- 4. PRODUCTS
INSERT INTO products (id, category_id, sku, name, slug, description, brand, capacity, capacity_unit, price, discount_price, stock, warranty_period, specifications, image_url, status, featured) VALUES
('p0000001-0000-0000-0000-000000000001', 'c0000001-0000-0000-0000-000000000001', 'PANEL-LON-550', 'LONGi Solar Hi-MO 5 550Wp Monocrystalline', 'longi-solar-hi-mo-5-550wp', 'Panel surya Monocrystalline half-cut cell efisiensi hingga 21.3% dengan garansi performa 25 tahun.', 'LONGi', 550, 'Wp', 2450000, 2300000, 150, '25 Tahun Garansi Performa', '{"efficiency": "21.3%", "cell_type": "Monocrystalline", "dimensions": "2278 x 1134 x 35 mm", "weight": "27.5 kg"}'::jsonb, 'https://images.unsplash.com/photo-1508873696983-2df5293cb325?auto=format&fit=crop&w=800&q=80', 'active', true),
('p0000001-0000-0000-0000-000000000002', 'c0000001-0000-0000-0000-000000000001', 'PANEL-CAN-600', 'Canadian Solar HiKu7 600Wp Mono PERC', 'canadian-solar-hiku7-600wp', 'Panel kapasitas besar cocok untuk atap komersial dan residensial premium dengan toleransi daya positif.', 'Canadian Solar', 600, 'Wp', 2850000, 2700000, 120, '25 Tahun Garansi Performa', '{"efficiency": "21.6%", "cell_type": "Mono PERC", "dimensions": "2384 x 1303 x 35 mm", "weight": "31 kg"}'::jsonb, 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80', 'active', true),
('p0000001-0000-0000-0000-000000000003', 'c0000001-0000-0000-0000-000000000002', 'INV-GRO-5KW', 'Growatt MIN 5000TL-X On-Grid Inverter 5kW', 'growatt-min-5000tl-x-5kw', 'Inverter 1-fasa dengan dual MPPT tracker, monitoring WiFi cerdas, dan efisiensi konversi hingga 98.4%.', 'Growatt', 5000, 'W', 14500000, 13800000, 40, '10 Tahun Garansi Pabrik', '{"max_dc_input": "7000W", "nominal_ac": "5000W", "efficiency": "98.4%", "mppt_trackers": "2"}'::jsonb, 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=800&q=80', 'active', true),
('p0000001-0000-0000-0000-000000000004', 'c0000001-0000-0000-0000-000000000002', 'INV-DEY-8KW', 'Deye SUN-8K-SG01LP1-EU Hybrid Inverter 8kW', 'deye-sun-8k-hybrid-8kw', 'Inverter Hybrid pintar mendukung input solar, baterai, generator, dan grid PLN dengan peralihan otomatis tanpa jeda (UPS grade).', 'Deye', 8000, 'W', 26500000, NULL, 25, '5 Tahun Garansi Pabrik', '{"battery_voltage": "48V", "nominal_ac": "8000W", "mppt_trackers": "2", "features": "AC Coupling & Smart Load"}'::jsonb, 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', 'active', true),
('p0000001-0000-0000-0000-000000000005', 'c0000001-0000-0000-0000-000000000003', 'BAT-PYL-US5000', 'Pylontech US5000 LiFePO4 Battery 4.8kWh 48V', 'pylontech-us5000-48kwh', 'Baterai modular lithium iron phosphate standar industri dengan 6000 siklus hidup pada 95% DoD.', 'Pylontech', 4800, 'Wh', 22000000, 21000000, 30, '10 Tahun Garansi', '{"usable_capacity": "4560Wh", "voltage": "48V", "cycles": "6000+ @ 90% DoD"}'::jsonb, 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80', 'active', true)
ON CONFLICT (id) DO NOTHING;

-- 5. PACKAGES & ITEMS
INSERT INTO packages (id, name, slug, system_type, description, capacity_kwp, estimated_production_kwh, estimated_price, installation_included, warranty_description, featured, status) VALUES
('k0000001-0000-0000-0000-000000000001', 'Paket Hemat Rumah Tangga 3.3 kWp On-Grid', 'paket-hemat-rumah-tangga-33-kwp', 'residential', 'Solusi ideal untuk rumah dengan daya PLN 3.500 - 5.500 VA. Menghemat tagihan listrik bulanan hingga 60-80%.', 3.3, 420.0, 48500000, true, 'Garansi panel 25 tahun, inverter 5 tahun, instalasi 1 tahun', true, 'active'),
('k0000001-0000-0000-0000-000000000002', 'Paket Mandiri Hybrid 5.5 kWp + Storage 4.8kWh', 'paket-mandiri-hybrid-55-kwp', 'hybrid', 'Sistem cerdas On-Grid dengan cadangan baterai, rumah tetap menyala terang bahkan saat pemadaman listrik PLN.', 5.5, 680.0, 98000000, true, 'Garansi panel 25 tahun, inverter 5 tahun, baterai 10 tahun', true, 'active'),
('k0000001-0000-0000-0000-000000000003', 'Paket Komersial & Kantor 20 kWp 3-Phasa', 'paket-komersial-kantor-20-kwp', 'commercial', 'Dirancang khusus untuk kantor ruko, pabrik kecil, atau kafe. Pangkas beban operasional puncak di siang hari.', 20.0, 2600.0, 275000000, true, 'Garansi performa 25 tahun, O&M gratis 1 tahun pertama', true, 'active')
ON CONFLICT (id) DO NOTHING;

INSERT INTO package_items (id, package_id, product_id, quantity, notes) VALUES
('i0000001-0000-0000-0000-000000000001', 'k0000001-0000-0000-0000-000000000001', 'p0000001-0000-0000-0000-000000000001', 6, '6 unit panel LONGI 550Wp = 3.3 kWp total'),
('i0000001-0000-0000-0000-000000000002', 'k0000001-0000-0000-0000-000000000001', 'p0000001-0000-0000-0000-000000000003', 1, '1 unit Growatt MIN Inverter 5kW 1-Phasa')
ON CONFLICT (id) DO NOTHING;

-- 6. ARTICLES
INSERT INTO article_categories (id, name, slug) VALUES
('a0000001-0000-0000-0000-000000000001', 'Panduan & Edukasi', 'panduan-edukasi'),
('a0000001-0000-0000-0000-000000000002', 'Teknologi & Regulasi', 'teknologi-regulasi')
ON CONFLICT (id) DO NOTHING;

INSERT INTO articles (id, title, slug, excerpt, content, thumbnail_url, category_id, status, meta_title, meta_description, published_at) VALUES
('art00001-0000-0000-0000-000000000001', 'Panduan Lengkap Memilih Sistem PLTS untuk Rumah Tangga di Indonesia', 'panduan-lengkap-memilih-sistem-plts-rumah-tangga', 'Pelajari perbedaan sistem On-Grid, Off-Grid, dan Hybrid agar Anda dapat memilih sistem solar yang paling efisien dan hemat biaya.', '## Mengapa Beralih ke Tenaga Surya?\n\nEnergi surya kini bukan lagi teknologi masa depan yang mahal, melainkan investasi finansial yang sangat rasional bagi pemilik hunian di Indonesia. Dengan rata-rata radiasi sinar matahari mencapai 4.5 hingga 5.1 kWh/m2/hari, atap rumah Anda berpotensi menjadi pembangkit listrik mandiri.\n\n### 1. Sistem On-Grid (Terkoneksi PLN)\nSistem ini paling populer untuk residensial karena biaya investasi awal yang paling ekonomis. Seluruh daya yang dihasilkan panel surya langsung digunakan oleh peralatan rumah Anda di siang hari, mengurangi pemakaian meteran PLN secara drastis.\n\n### 2. Sistem Hybrid (PLN + Baterai)\nSistem hybrid menggabungkan keunggulan On-Grid dengan keandalan baterai penyimpan energi. Saat terjadi gangguan jaringan PLN, rumah Anda tetap mendapatkan pasokan listrik darurat.\n\n### Perhitungan ROI (Return on Investment)\nUmumnya, pemasangan PLTS Atap di Indonesia mencapai masa balik modal (Break-Even Point) antara 4.5 hingga 6 tahun, sementara usia pakai modul panel surya berkualitas dapat mencapai lebih dari 25 tahun.', 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80', 'a0000001-0000-0000-0000-000000000001', 'published', 'Panduan Memilih Sistem PLTS Rumah Tangga - GREEN ENERGY', 'Pelajari cara memilih sistem PLTS On-Grid, Off-Grid, dan Hybrid terbaik untuk rumah Anda.', NOW())
ON CONFLICT (id) DO NOTHING;

-- 7. TESTIMONIALS
INSERT INTO testimonials (id, customer_name, company_name, customer_photo, testimonial, rating, project_type, status) VALUES
('t0000001-0000-0000-0000-000000000001', 'Bambang Trihatmojo', 'Pemilik Rumah di BSD City', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', 'Tagihan listrik rumah saya turun dari rata-rata 3.8 juta menjadi hanya 900 ribuan per bulan setelah pasang paket Hybrid 5.5 kWp dari Green Energy. Tim teknisinya rapi dan sangat profesional.', 5, 'Residensial 5.5 kWp Hybrid', 'active'),
('t0000001-0000-0000-0000-000000000002', 'Ir. Hendra Kusuma', 'PT Cipta Mandiri Logistik', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', 'Pemasangan PLTS 30 kWp di atap gudang logistik kami selesai tepat waktu dalam 2 minggu. Monitoring via aplikasi sangat memudahkan kami mengukur efisiensi penghematan bulanan.', 5, 'Komersial 30 kWp On-Grid', 'active')
ON CONFLICT (id) DO NOTHING;

-- 8. BANNERS
INSERT INTO banners (id, title, subtitle, image_url, button_text, button_url, position, status) VALUES
('b0000001-0000-0000-0000-000000000001', 'Investasi Hijau, Tagihan Listrik Hemat Hingga 80%', 'Solusi Pembangkit Listrik Tenaga Surya terintegrasi dengan garansi performa 25 tahun.', 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1600&q=80', 'Konsultasi Sekarang', '/konsultasi', 'home_hero', 'active')
ON CONFLICT (id) DO NOTHING;
