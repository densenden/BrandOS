# Product Roadmap

## V1 - Franchise Partner Dashboard (COMPLETE)

1. [x] **Database Schema & Region Management** — Prisma models for regions, user-region assignments, and licensee relationships with customers/leads. Support for postal code ranges, cities, and states as region definitions. `M`
2. [x] **Admin Region Assignment Interface** — Admin dashboard pages to create regions, assign them to licensees, and manage the franchise network structure. One region per licensee in V1. `M`
3. [x] **Customer Assignment Logic** — Automatic assignment based on postal code/city matching, manual admin override, and acquisition-based assignment for licensee-created leads. `M`
4. [x] **Licensee Authentication & Access Control** — Separate login area at /partner-login with role-based access control for Licensee role using Supabase Auth. Row-level data isolation enforced. `M`
5. [x] **Licensee Dashboard with Metrics** — Real-time dashboard showing total leads, conversion rate, total revenue, and average package value for assigned customers. `M`
6. [x] **Customer List with Filtering** — Paginated customer list with filtering by month/status, search by name/company/email, and CSV export functionality. `L`
7. [x] **Lead Management for Licensees** — Lead creation form for licensees, automatic assignment to creator, and view of all assigned leads with status tracking. `M`
8. [x] **API Layer with Data Isolation** — REST API endpoints for admin (regions, licensee assignments) and licensee operations (metrics, customers, leads) with strict permission checks. `L`
9. [x] **Testing & Quality Assurance** — Unit tests for database models, API endpoints, and UI components. Integration testing for data isolation and authentication flows. `M`

## V2 - Enhanced Analytics & Multi-Region Support

10. [ ] **Multi-Region Assignment per Licensee** — Remove one-region limitation, allow admins to assign multiple regions to a single licensee. Update UI to show all assigned regions. `M`
11. [ ] **Advanced Performance Analytics** — Drill-down analytics with time-series charts, cohort analysis, and performance trends over time. Export analytics reports as PDF. `L`
12. [ ] **Benchmarking Dashboard** — Compare licensee performance against network averages and top performers. Show percentile rankings and growth rates. `M`
13. [ ] **Lead Source Tracking** — Track where leads originate (public form, licensee acquisition, admin import) and analyze conversion rates by source. `S`
14. [ ] **Customer Status Workflow** — Allow licensees to update customer status through defined workflows (lead -> contacted -> workshop -> proposal -> order). Admin approval for status changes. `M`
15. [ ] **Notification System** — Email and in-app notifications for new lead assignments, customer status changes, and important updates from administrators. `M`

## V3 - Commission & Financial Management

16. [ ] **Commission Calculation Engine** — Automated commission tracking based on customer revenue and contract terms. Support for tiered commission structures and bonuses. `XL`
17. [ ] **Royalty Payment Management** — Track monthly royalty payments from licensees to franchise headquarters. Generate invoices and payment reminders. `L`
18. [ ] **Financial Dashboard** — Licensee view of earnings, commissions, and royalty payments. Admin view of network-wide revenue and payment status. `M`
19. [ ] **Invoice Generation** — Automated invoice creation for customer contracts and franchise royalties. PDF export with customizable templates. `M`
20. [ ] **Payment Integration** — Integrate with payment providers (Stripe, PayPal) for commission payouts and royalty collection. `L`

## V4 - Collaboration & Training

21. [ ] **Licensee Communication Hub** — Internal messaging system for licensee-to-admin and licensee-to-licensee communication. Support for announcements and broadcasts. `L`
22. [ ] **Knowledge Base** — Centralized documentation repository with best practices, training materials, and process guides for licensees. `M`
23. [ ] **Onboarding Workflow** — Structured onboarding process for new licensees with tasks, training modules, and progress tracking. `M`
24. [ ] **Community Forum** — Discussion forum for licensees to share experiences, ask questions, and learn from each other. Moderated by administrators. `L`
25. [ ] **Live Chat Support** — Real-time chat support for licensees to get help from administrators or support team. `M`

## V5 - Advanced Features & Mobile

26. [ ] **Custom Geographic Territories** — Support for polygon-based region definitions for complex territories. Visual map editor for drawing custom boundaries. `XL`
27. [ ] **Mobile-Responsive Enhancements** — Optimize all dashboards and workflows for mobile devices. Progressive Web App (PWA) capabilities for offline access. `L`
28. [ ] **Native Mobile Apps** — iOS and Android apps with push notifications, offline data sync, and mobile-optimized interfaces. `XL`
29. [ ] **Lead Assignment Rules** — Configurable rules engine for automatic lead routing based on region, capacity, specialty, or performance metrics. `L`
30. [ ] **Reporting Automation** — Scheduled reports delivered via email (weekly performance summaries, monthly financials, quarterly reviews). `M`
31. [ ] **API for Third-Party Integrations** — Public API with documentation for integrating SenFunding with external CRM, accounting, or marketing tools. `L`
32. [ ] **Customer Self-Service Portal** — Allow end customers to track their funding application status, upload documents, and communicate with their assigned licensee. `XL`

> Notes
> - V1 features are complete and production-ready
> - V2-V5 ordered by business value and technical dependencies
> - Each item represents an end-to-end functional feature with frontend and backend components
> - Effort estimates: XS (1 day), S (2-3 days), M (1 week), L (2 weeks), XL (3+ weeks)
