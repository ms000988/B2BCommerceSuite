# Copilot Instructions for B2BCommerceSuite

- This repo is a partial full-stack scaffold with two main pieces:
  - `backend/WebApi`: ASP.NET Core 10 web API project with one static `api/products` controller.
  - `frontend/react-app`: Create React App frontend with an `axios` API client.
- There is also a `src/` folder containing a Clean Architecture draft: `Domain`, `Application`, `Infrastructure`, and a separate `src/WebApi` controller.
  - That `src/` tree appears to be intended for MediatR-based query handling, but it is not currently wired into `backend/WebApi`.

## What to focus on

- For backend changes, treat `backend/WebApi/Program.cs` and `backend/WebApi/Controllers/ProductsController.cs` as the source of truth for the running API.
- For frontend work, inspect `frontend/react-app/src/api/client.ts` and `frontend/react-app/src/pages/Products.tsx`.
- The current frontend app does not render `Products.tsx` from `App.tsx`; this is an important gap before end-to-end behavior can be assumed.
- The `src/` Clean Architecture implementation is useful for design direction, but do not assume it is already integrated into the running backend.

## Important project-specific notes

- Backend startup currently enables `AllowAll` CORS and Swagger in `backend/WebApi/Program.cs`.
- `frontend/react-app/src/api/client.ts` uses `http://localhost:5428/api`, but `backend/WebApi/Properties/launchSettings.json` configures `http://localhost:5248`.
  - Verify the actual API port before changing frontend API calls.
- `docs/TASKS.md` shows the project is still in an early phase and many features are planned but not implemented.
- The `docker/` folder is currently empty, so do not rely on container orchestration artifacts in this repo.

## Recommended workflow

- Run backend from repo root:
  - `dotnet run --project backend/WebApi/WebApi.csproj`
- Run frontend from `frontend/react-app`:
  - `npm install`
  - `npm start`
- Build frontend with:
  - `npm run build` in `frontend/react-app`
- Use `backend/WebApi/Properties/launchSettings.json` to confirm which ports are active.

## Code patterns and conventions

- Backend controllers are minimal API-style ASP.NET controllers with explicit route attributes.
- Frontend uses Create React App and `axios` for HTTP requests.
- The `src/` area uses a MediatR-style `IRequest`/`IRequestHandler` pattern:
  - `src/Application/Products/Queries/GetProductsQuery.cs`
  - `src/Application/Handlers/GetProductsQueryHandler.cs`
  - `src/Infrastructure/Repository/ProductRepository.cs`
- The architecture diagram in `docs/SYSTEM_ARCHITECTURE_DIAGRAM.md` shows intended flow:
  - Frontend → Web API → Application → Domain → Infrastructure → Database.

## When contributing

- Prefer small, verifiable changes: update the running backend first, then wire frontend calls.
- If adding new API endpoints, keep controller routes under `api/*` and preserve Swagger support.
- If using the `src/` Clean Architecture tree, clearly document what wiring is required to connect it to `backend/WebApi`.

## Feedback request

- If any section is unclear or missing key patterns, please point to the files or workflow you want the agent to prioritize.
