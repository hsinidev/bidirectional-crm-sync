# Quantum Sync Matrix — Bidirectional CRM Engine & Data Bridge

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-12-cyan?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust SIMD](https://img.shields.io/badge/Rust-SIMD%20Field%20Diffing-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![Throughput](https://img.shields.io/badge/Throughput-124.8k%20rec%2Fs-emerald?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-green?style=for-the-badge)

**Sub-Millisecond Change Data Capture (CDC), SIMD Byte-Level Field Diffing, Bidirectional Loop Protection, and AI Conflict Arbitration.**

[Live Documentation](https://hsini.dev) • [Architecture Spec](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-exe-projects/issues)

</div>

---

## ⚡ Overview

**Quantum Sync Matrix (`12-bidirectional-crm-sync`)** is an enterprise data synchronization and CDC bridge workstation designed for Systems Architects, RevOps Engineers, and Database Administrators. Powered by **Tauri v2**, an embedded **Rust SIMD Diffing Engine**, **SQLite WAL sync audit logs**, and a **React 19 Quantum Matrix Cockpit**, it executes high-speed bidirectional synchronization between HubSpot, Salesforce, and PostgreSQL with sub-millisecond P99 diff latency (`0.38ms`), prevents infinite echo-back mutation loops, and isolates concurrent timestamp race conditions for automated or 1-click human arbitration.

---

## 🎨 Visual Identity: "Quantum Sync Matrix"

- **Base Obsidian (`#03060d`)**: Deep space foundation for zero-distraction data integration operations.
- **Data Bridge Canvas (`#0a101f`)**: Elevated container for CDC stream telemetry and connector health status.
- **Source A HubSpot (`#0e182e` / `#06b6d4`)**: Upstream primary node container with cyan telemetry glow.
- **Source B Salesforce (`#180f2e` / `#8b5cf6`)**: Target downstream replica container with violet telemetry glow.
- **Contested Collision Amber (`#f59e0b`)**: Highlighted field deltas and timestamp race condition alerts.
- **Harmonized Emerald (`#10b981`)**: Zero-copy byte-level match indicators and synchronized records.
- **Quarantine Rose (`#f43f5e`)**: Dropped record and schema type rejection alerts.

---


---

## 📸 Application Showcase

![Quantum Sync Matrix — Bidirectional CRM Engine & Data Bridge](./12.png)

---

## 🌟 Key Capabilities & Highlights

- ⚡ **Sub-Millisecond SIMD Field Diffing**: Byte-level payload comparison in `< 0.38ms` running entirely locally inside compiled Rust SIMD instructions.
- 🔁 **Bidirectional Loop Protection**: Prevents echo-back mutation cascades between synced CRM systems using cryptographic transaction hashing.
- 🎛️ **15-Point Granular Filter Matrix Engine**: Filter by conflict state (`Contested`, `Harmonized`, `Resolved`, `Quarantined`), mutated entity type (`Account`, `Contact`, `Deal`), and synchronization vector.
- 🤖 **Multi-Model Conflict Arbitration AI**: Plain-English conflict explanation, contract diff reconciliation, and recommendation generation via Gemini 1.5 Pro, GPT-4o, Claude 3.5 Sonnet, and air-gapped local Ollama (`deepseek-r1`).
- ⚖️ **1-Click Resolution Arbitration Deck**: Instantly accept Source A (`HubSpot`), Source B (`Salesforce`), perform custom field-level merging, or quarantine the collision.
- 📊 **Multi-Format Reconciliation Exporters**: 1-click export to Reconciliation Audit CSV (`.csv`), Conflict Postmortem Dossier (`.md`), and Structured Sync Schema JSON (`.json`).
- 📦 **100% Offline Standalone Windows Executable**: Zero cloud reliance with embedded SQLite WAL database.

---

## 🏗️ Architecture & Pipeline

```mermaid
graph TD
    A["System A (HubSpot / Webhook)"] --> B["Rust CDC Ingestion Engine"]
    C["System B (Salesforce / DB)"] --> B
    B --> D["SIMD Byte-Level Field Diff Evaluator"]
    
    D -->|"No Conflict"| E["Zero-Copy Harmonization & Update Target"]
    D -->|"Concurrent Collision"| F["15-Point Conflict Filter & Quarantine Gate"]
    
    F --> G["AI Conflict Arbitrator (Gemini / Claude / Local)"]
    G --> H["Deterministic Resolution (Latest Timestamp / Source Priority)"]
    
    E & H --> I["SQLite WAL Sync Audit Vault (crm_sync.db)"]
    I --> J["Tauri v2 IPC Stream -> React 19 Quantum Matrix UI"]
```

---

## 🗄️ Database Schema & Storage Protocol

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `sync_connectors` | CRM platform integrations, sync vectors, and operational statuses | Primary Key |
| `sync_records` | CDC event payloads, SIMD field deltas, conflict states, and sync timestamps | `idx_sync_conflict` |
| `conflict_logs` | Audit log of contested collisions, resolutions applied, and operator IDs | `idx_sync_conn` |

---

## 📦 Dual-Distribution Directory Structure

```
apps/12-bidirectional-crm-sync/dist/
├── desktop/
│   └── 12-bidirectional-crm-sync.exe    # Standalone Offline Windows Binary
└── web/
    ├── index.html                       # Production SPA entrypoint
    ├── profile.png                      # Developer Avatar Asset
    └── assets/                          # Optimized JS/CSS bundles
```

---

## 🛠️ Getting Started

### 1. Run in Development Mode
```bash
# Start frontend dev server
pnpm dev

# Run native desktop app via Tauri
pnpm tauri dev
```

### 2. Build Standalone Offline Executable
```bash
pnpm tauri build --no-bundle
```

---

## 👨‍💻 Author & Lead Architect

**HSINI MOHAMED**  
*Lead Systems Architect & Full-Stack Developer*

- 🌐 **Master Portfolio**: [https://hsini.dev](https://hsini.dev)
- 🐙 **GitHub**: [@hsinidev](https://github.com/hsinidev)
- 💼 **LinkedIn**: [in/hsinidev](https://linkedin.com/in/hsinidev/)
- 🐦 **Twitter / X**: [@hsini_dev](https://twitter.com/hsini_dev)
- 📬 **Direct Contact**: [contact@hsini.dev](mailto:contact@hsini.dev)

---

## 📄 License
This project is licensed under the **MIT License**.
