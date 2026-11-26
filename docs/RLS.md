# Kebijakan Row Level Security (RLS)

Seluruh tabel publik pada skema database Green Energy dilindungi oleh PostgreSQL Row Level Security:

| Tabel | Public | Customer | Sales | Finance | Project Manager | Technician | Admin / Super Admin |
|---|---|---|---|---|---|---|---|
| `categories` | SELECT (active) | SELECT | ALL | SELECT | SELECT | SELECT | ALL |
| `products` | SELECT (active) | SELECT | ALL | SELECT | SELECT | SELECT | ALL |
| `packages` | SELECT (active) | SELECT | ALL | SELECT | SELECT | SELECT | ALL |
| `customers` | INSERT | SELECT/UPDATE (own) | ALL | SELECT | SELECT | - | ALL |
| `leads` | INSERT | SELECT (own) | ALL | - | SELECT | - | ALL |
| `quotations` | - | SELECT/UPDATE (accept/reject own) | ALL | SELECT | SELECT | - | ALL |
| `orders` | - | SELECT (own) | ALL | ALL | ALL | SELECT | ALL |
| `invoices` | - | SELECT (own) | SELECT | ALL | - | - | ALL |
| `payments` | - | SELECT/INSERT (pending own) | SELECT | ALL | - | - | ALL |
| `projects` | - | SELECT (own) | SELECT | SELECT | ALL | SELECT | ALL |
| `project_updates` | - | SELECT (own project) | SELECT | - | ALL | INSERT | ALL |
| `audit_logs` | - | - | - | - | - | - | SELECT |

RLS menggunakan helper function `auth.get_user_role()` dengan `SECURITY DEFINER` dan `search_path` eksplisit untuk menghindari rekursi kebijakan RLS.
