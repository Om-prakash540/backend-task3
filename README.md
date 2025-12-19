# Multi-Tenant Issue & Activity Management API

## Architecture & Design Decisions

This section answers the **mandatory architecture questions** required for the backend hiring assignment.

---

## 1. How did you implement multi-tenancy in NestJS?

Multi-tenancy is implemented using **organization-based data scoping**.

* Each request carries mocked user context via HTTP headers:

  * `x-user-id`
  * `x-org-id`
  * `x-role`
* A custom **UserContextMiddleware** extracts these headers and attaches a `user` object to the request.
* Every database model (Issue, Activity) includes an `organizationId` field.
* All read/write operations in services explicitly filter by `organizationId`.

This ensures:

* Users can only access data belonging to their own organization
* No shared or global data access across tenants

Multi-tenancy is enforced at the **service/database query level**, not just at the controller layer.

---

## 2. Where does authorization logic live (Guard vs Service) and why?

Authorization logic primarily lives in the **service layer**, with optional role checks in guards.

**Reasoning:**

* Services are the last line before database access
* Prevents accidental bypass of authorization logic if controllers change
* Ensures business rules are always enforced regardless of entry point

Examples:

* Only `ADMIN` users can:

  * Update issue status
  * Change assignee
  * Delete issues

This approach is safer than controller-only checks and is easier to audit and test.

---

## 3. How would you prevent cross-organization data leaks in production?

To prevent cross-organization data leaks:

* Enforce `organizationId` filtering on **every Prisma query**
* Never query by `id` alone without also checking `organizationId`
* Centralize database access through services
* Avoid exposing raw Prisma client outside services

Additional production safeguards:

* Database-level indexes on `(id, organizationId)`
* Row-level security (RLS) if using PostgreSQL
* Strict DTO validation using `class-validator`
* Code reviews focused on tenant isolation

---

## 4. What parts of this system would break or need redesign at scale (100,000 organizations)?

At large scale, the following would require redesign:

1. **Single database**

   * Would need sharding or per-tenant databases

2. **Middleware-based user context**

   * Should move to JWT-based authentication with tenant claims

3. **Activity logging**

   * High write volume may require async processing or event queues

4. **Indexes & queries**

   * Need optimized compound indexes and pagination

5. **Monolithic structure**

   * Could evolve into microservices (Issues, Activities, Auth)

---

## 5. What features did you intentionally skip due to time constraints and why?

The following features were intentionally skipped:

* Authentication / Login system

  * Explicitly out of scope per assignment

* Automated testing

  * Time constraint (2 hours)

* Pagination & filtering

  * Not required for core functionality

* Audit metadata (timestamps per field change)

  * Basic activity logging implemented instead

* Deployment configuration (Docker, CI/CD)

  * Explicitly out of scope

These decisions allowed focus on **correct architecture, data isolation, and authorization**, which are the core evaluation criteria.

---

## Final Notes

This backend focuses on:

* Correct NestJS architecture
* Strong multi-tenancy enforcement
* Clean separation of concerns
* Production-safe authorization patterns

The application starts successfully using:

```bash
npm run start
```
