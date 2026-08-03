# TANVION.NET — Vision Document
**Version 1.0** | **Date:** 2026-08-02 | **Status:** Approved

---

## 1. The Problem

Bangladesh's ISP market is scaling rapidly, yet **no Bangladeshi ISP operates on a Fiber Digital Twin / GIS-based platform**. Operators today manage fiber networks with:

- Spreadsheets and whiteboards instead of a live digital representation of the physical plant.
- No way to instantly answer: *"Which customers are affected by this fiber cut?"*
- Manual, paper-based field workflows for installs, repairs, and technician dispatch.
- No real-time view of ONU/PPPoE/traffic/bandwidth status across the network.

This makes outages costly, repairs slow, scaling chaotic, and growth unpredictable.

---

## 2. The Solution — Tanvion.net

Tanvion.net is a **commercial, production-grade ISP Management Platform** — an enterprise operating system for the entire ISP lifecycle, built around its core differentiator: the **Fiber Digital Twin Engine**.

| Capability | What it does |
|---|---|
| **Fiber Digital Twin** | The entire fiber plant (Office → Fiber Core → TZ → Joint → Splitter → Port → Customer) is stored as a **graph**, enabling instant forward/reverse tracing. |
| **Fiber Cut Impact Analysis** | On an outage, the engine immediately determines: affected customers, ONU/Router/Switch/Splitter, **affected revenue**, repair distance, repair history, technician assignment, estimated fiber required, and alternative routes. |
| **GIS Network Map** | Full fiber/office/pole/customer mapping on PostGIS — polyline routes, distances, areas, and fast nearby-search. |
| **Realtime Engine** | Socket.IO push of PPPoE status, ONU status, traffic, bandwidth, alarms, and notifications — every 5–10s or event-based. No page refresh. |
| **Enterprise Back Office** | CRM, Billing, Finance, Inventory, Ticketing, Reports, Analytics, Roles & Permissions, Audit. |
| **Field Engineer App** | Android/iOS app with GPS, camera, QR/ONU/Router scanning, offline sync via SQLite, and repair workflows. |

---

## 3. Target Scale (Designed From Day One)

- **100,000+** customers
- **50,000+** ONUs
- **500+** OLTs
- Unlimited fiber cores, splitters, TZs, joint boxes, offices, branches, staff, technicians

Every architectural decision — database, indexes, graph design, realtime pipeline, offline sync, scaling strategy — is made for this scale. **No shortcuts, no simplification.**

---

## 4. Core Killer Feature — The Fiber Digital Twin Engine

A **graph-based data model** where:

- **Node types:** Office, Fiber Cable, Fiber Core, TZ, Joint, Splitter, Port, Customer.
- **Edges:** physical/logical connections between nodes.
- **Forward trace:** Office → Customer (installed path).
- **Reverse trace:** Customer → Office (fault root-causing).
- **Fiber Cut AI:** impact analysis across customers, equipment, and revenue, with automated repair dispatch.

The physical ISP chain (below) maps directly into this graph:

```
INTERNET → Core Router → MikroTik Router → Aggregation Switch
   → OLT Rack → PON Port → Fiber Cable (24 Core) → TZ-001 → Splitter 1:8
   → Customer A / Fiber Core-3453 → TZ-002 → Splitter 1:4 → Customer B / C
```

---

## 5. Success Metrics

| Metric | Target (Year 1) |
|---|---|
| Customer onboarding time (paper → live) | < 5 minutes |
| Mean time to repair (MTTR) after fiber cut | −50% vs baseline |
| % of network plant digitized | 100% |
| Realtime visibility (% of sites live) | 100% |
| Technician dispatch via mobile app | 100% |
| Billing/invoice accuracy & automation | 99%+ / automated |
| Downtime on self-hosted platform | < 0.5% (SLA 99.5%) |

---

## 6. Why Tanvion.net Wins

1. **First mover** on Fiber Digital Twin + GIS in the Bangladeshi ISP market.
2. **Scale-ready architecture** — monorepo, modular DDD, CQRS, event-driven, PostGIS — built for 100k+ customers, split-ready for microservices.
3. **Offline-first field operations** — engineers work in remote areas without connectivity and sync later.
4. **Realtime operations center** — the whole network status on one live screen.

---

*Next: Phase 02 — Project Initialization (Monorepo Scaffold).*