# 🏢 OfficeLink - HR Management System
> **Advanced Corporate Operations Hub** 🚀

OfficeLink is a state-of-the-art web-based Human Resource Management platform engineered to digitalize and centralize core workforce actions. It unifies workforce directories, leave systems, calendars, and document vaults into a single responsive platform to eliminate manual bottlenecks and improve operational efficiency.

---

## 👤 Project Overview & Context
* **Presented By:** Snehal Kotagi
* **Academic Institution:** Dr. D.Y. Patil School of MCA (SPPU)
* **Academic Year:** 2025-2026

---

## ⚡ Enterprise Tech Stack

OfficeLink is built using the robust **MERN Stack** architecture for high performance and scaling:

* **Frontend:** React.js (Single Page Application), Tailwind CSS (Responsive Layouts), Axios, and TanStack Query for seamless state synchronization.
* **Backend Engine:** Node.js & Express.js (High-performance REST APIs secured via JWT & bcryptjs).
* **Database Layer:** MongoDB NoSQL Database managed via Mongoose schemas for flexible document storage.
* **Cloud Storage:** Cloudinary API integrated for a secure, central employee document vault.

---

## 🎯 Strategic Core Objectives

* **Centralized Hub:** Provides a single, secure source of truth for handling personnel, attendance, and compliance files.
* **Routine Automation:** Reduces error rates, eliminates duplicate data administration, and replaces paper/spreadsheet logs.
* **Role-Based Access Control (RBAC):** Guarantees strict security isolation between Administrative control and Employee tools using JSON Web Tokens (JWT).

---

## 📦 Core Platform Modules

### 🔐 1. Auth & Directory Portal
* Secure login/logout paths utilizing encrypted token verifications.
* Detailed management of employee profiles, dynamic job roles, and department status tracking.

### 📅 2. Workforce Tracking (Attendance & Leaves)
* Exact timestamp-based daily clock-in and clock-out logging.
* Automated leave request workflows with built-in date validations and real-time status updates.

### 📁 3. Task & File Vault
* Shared office calendars with priority-based task allocations and strict deadlines.
* Interactive document system for uploading, previewing, and downloading compliance certificates safely.

---

## 👥 System User Roles

### 👑 Administrator Portal
* Full CRUD access: Create, modify, and terminate employee profile mappings.
* Audit and monitor comprehensive workforce attendance histories and live timelines.
* Review, provide custom administrative remarks, and finalize leave requests.
* Organize corporate event timelines and push task structures.

### 💼 Employee Portal
* Personalized interactive landing page featuring clear performance and shift metrics.
* Simple tools to perform swift daily check-ins and check-outs.
* Quick application forms to file leaves and trace live tracking updates.
* Personal storage vault to push required verification files and track pending tasks.

---

## 📊 Administrative Insights & Analytics
The Admin UI incorporates interactive data charts to support immediate resource scheduling:
* **Attendance Velocity:** Charts daily check-in rhythms across a rolling 7-day canvas.
* **Leave Distribution:** Segregates approved, pending, and rejected parameters into clear visual distribution arcs.

---

## 🧪 System Testing Matrix

The core modules have been thoroughly verified through strict test scripts:

| Test ID | Target Module | Tested Scenario | Expected Behavior | Outcome |
| :--- | :--- | :--- | :--- | :--- |
| **TC_01** | Authentication | Login attempt with valid credentials | Redirect to corresponding Dashboard | ✅ **PASSED** |
| **TC_03** | Route Guards | Unauthorized dashboard access bypass | Block navigation, redirect to Login | 🔒 **BLOCKED** |
| **TC_06** | Attendance | Standard check-in/check-out action | Write exact timestamp logs to DB | ✅ **PASSED** |
| **TC_11** | Leave Request | Admin signs off leave request | Update database status & notify user | ✅ **PASSED** |
| **TC_14** | Document Vault | Upload invalid document format | Block upload and display alert modal | ❌ **REJECTED** |

---

## 🚀 Future Enhancements
* 💵 Modular automated payroll processing engine.
* 🛡️ Biometric hardware terminal integrations for on-premise tracking.
* 📲 Offline functionality using Progressive Web Apps (PWA).
* 🤖 Advanced AI-driven conversational HR assistants.
*
