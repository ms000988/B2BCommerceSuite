                          ┌──────────────────────────┐
                          │        Frontend          │
                          │   React + TypeScript     │
                          │  (Pages, Components,     │
                          │   Hooks, State, API)     │
                          └─────────────┬────────────┘
                                        │
                                        ▼
                          ┌──────────────────────────┐
                          │        Web API           │
                          │     ASP.NET Core         │
                          │ Controllers / Endpoints  │
                          │ Authentication (JWT)     │
                          │ Authorization (Roles)    │
                          │ Validation / Swagger     │
                          └─────────────┬────────────┘
                                        │
                                        ▼
                    ┌────────────────────────────────────────┐
                    │           Application Layer             │
                    │  Use Cases (Commands / Queries)         │
                    │  DTOs                                   │
                    │  Interfaces (Repositories, Services)    │
                    │  Business Rules (Non‑Domain)            │
                    └───────────────────┬────────────────────┘
                                        │
                                        ▼
                    ┌────────────────────────────────────────┐
                    │               Domain Layer              │
                    │  Entities (Product, Order, User…)      │
                    │  Value Objects (Money, Email…)         │
                    │  Domain Services                       │
                    │  Enums (OrderStatus, Roles…)           │
                    └───────────────────┬────────────────────┘
                                        │
                                        ▼
                    ┌────────────────────────────────────────┐
                    │           Infrastructure Layer          │
                    │  EF Core DbContext                      │
                    │  Repositories Implementations           │
                    │  SQL Server                             │
                    │  Azure Storage / Key Vault (optional)   │
                    │  Logging / Email / External Services    │
                    └───────────────────┬────────────────────┘
                                        │
                                        ▼
                          ┌──────────────────────────┐
                          │       SQL Database       │
                          │   Tables, Relations,     │
                          │   Indexes, Constraints   │
                          └──────────────────────────┘
Frontend → API → Application → Domain → Infrastructure → Database
