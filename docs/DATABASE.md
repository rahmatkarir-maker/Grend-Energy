# Arsitektur Database GREEN ENERGY

## Skema Relasional Inti

```
+-------------------+       +--------------------+       +---------------------+
|     customers     | <---> |       leads        | <---> |       surveys       |
+-------------------+       +--------------------+       +---------------------+
          ^                           |
          |                           v
          |                 +--------------------+
          +---------------> |     quotations     |
          |                 +--------------------+
          |                           |
          |                           v
          |                 +--------------------+       +---------------------+
          +---------------> |       orders       | <---> |      projects       |
          |                 +--------------------+       +---------------------+
          |                           |                             |
          |                           v                             v
          |                 +--------------------+       +---------------------+
          +---------------> |      invoices      |       |   project_updates   |
          |                 +--------------------+       +---------------------+
          |                           |
          v                           v
+-------------------+       +--------------------+
|     profiles      | <---> |      payments      |
+-------------------+       +--------------------+
```

## Pola Penomoran Dokumen (Auto Sequencing)
Seluruh penomoran dokumen diatur di PostgreSQL level trigger:
- `customers` -> `CUST-YYYYMM-XXXX`
- `leads` -> `LEAD-YYYYMM-XXXX`
- `quotations` -> `QUO-YYYYMM-XXXX`
- `orders` -> `ORD-YYYYMM-XXXX`
- `invoices` -> `INV-YYYYMM-XXXX`
- `payments` -> `PAY-YYYYMM-XXXX`
- `projects` -> `PRJ-YYYYMM-XXXX`
- `technicians` -> `TECH-XXX`

Nomor dokumen dibuat aman terhadap kondisi *concurrent access* menggunakan native PostgreSQL sequence.
