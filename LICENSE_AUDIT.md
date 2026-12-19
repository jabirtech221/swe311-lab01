# SWE311 Lab 01: License Compliance Audit & SPDX Integration

- **Repository URL:** `https://github.com/jabirtech221/swe311-lab01`
- **Project License:** `Apache-2.0`
- **Author:** `jabirtech221` (`sulaimanjmubt252321@st.futminna.edu.ng`)

---

## 1. Dependency License Summary Table

Executed `npx license-checker --summary` in `swe311-lab01` after installing `express` (`^5.3.0`), `lodash` (`^4.18.1`), and `mysql2` (`^3.27.0`):

| License | Package Count | Category | Commercial / Proprietary Compatibility |
| :--- | :---: | :--- | :--- |
| **MIT** | 69 | Permissive | Compatible (preserve copyright & license notice) |
| **ISC** | 5 | Permissive | Compatible (preserve copyright & license notice) |
| **Apache-2.0** | 1 | Permissive (with patent grant) | Compatible (preserve `LICENSE`, `NOTICE`, & notices) |
| **BSD-3-Clause** | 1 | Permissive | Compatible (preserve copyright notice & no endorsement clause) |
| **Total** | **76** | **100% Permissive** | **Safe for proprietary commercial distribution** |

All 76 direct and transitive packages use permissive OSI-approved licenses (`MIT`, `ISC`, `Apache-2.0`, `BSD-3-Clause`). None impose copyleft obligations on proprietary source code.

---

## 2. License Compatibility Matrix (MIT, Apache 2.0, GPLv3, AGPLv3)

| Feature / Dimension | MIT | Apache 2.0 | GPLv3 | AGPLv3 |
| :--- | :--- | :--- | :--- | :--- |
| **License Type** | Permissive | Permissive | Strong Copyleft | Strong Network Copyleft |
| **Proprietary Relicensing** | Allowed | Allowed | Not allowed (derivatives must be GPLv3) | Not allowed (derivatives must be AGPLv3) |
| **Explicit Patent Grant** | No | Yes (Section 3) | Yes (Section 11) | Yes (Section 11) |
| **Modification Disclosure** | Not required | Not required (must state changes) | Required upon distribution | Required upon distribution **or network interaction** |
| **SaaS / Network Trigger** | None | None | None (internal/SaaS use without distribution does not trigger) | **Yes (Section 13)**: remote users interacting over a network must be offered corresponding source |
| **Compatible into Proprietary** | Yes | Yes | No (if linked/combined as derivative) | No (if linked/combined as derivative or exposed via network) |
| **Compatible with Apache 2.0** | Yes (one-way into Apache 2.0) | Yes | Yes (Apache 2.0 → GPLv3 one-way; combined work becomes GPLv3) | Yes (Apache 2.0 → AGPLv3 one-way; combined work becomes AGPLv3) |

---

## 3. Compatibility Analysis: Commercial Product + AGPL-3.0 Integration

### Scenario
An organization plans to release a proprietary commercial product incorporating `express`, `lodash`, and `mysql2` (all permissive), and later decides to integrate an **AGPL-3.0** library.

### Legal Consequences
1. **Copyleft Infection of Derivative Works:** Linking or tightly integrating an AGPL-3.0 library into the proprietary application creates a combined/derivative work. Under AGPL-3.0, the entire combined work must be licensed under **AGPL-3.0**—eliminating the ability to keep the product proprietary.
2. **Network Interaction Disclosure (Section 13):** Unlike GPLv3 (where running a modified service internally as SaaS does not trigger source distribution), **AGPL-3.0 Section 13** explicitly requires that if users interact with the software remotely over a computer network, the operator must provide a prominent offer for all users to download the **Corresponding Source** of the entire combined work.
3. **License Incompatibility & Notice Obligations:** While `MIT`, `ISC`, `BSD-3-Clause`, and `Apache-2.0` are one-way compatible *into* `AGPL-3.0`, the resulting product cannot be distributed under a proprietary EULA or Apache-2.0. Violating AGPL-3.0 terms automatically terminates the license grant (Section 8) and exposes the organization to copyright infringement liability.

### Architectural Consequences & Mitigations
1. **Do Not Directly Import/Link AGPL-3.0 Libraries:** Avoid `require()`/`import` of AGPL-3.0 packages inside the proprietary Node.js monolith.
2. **Replace or Dual-License:**
   - Substitute the AGPL-3.0 dependency with an `MIT`, `Apache-2.0`, or `BSD` alternative.
   - Or procure a **commercial/proprietary license** directly from the AGPL-3.0 copyright holder (if dual-licensed).
3. **Service Isolation (If Unavoidable):** If the AGPL-3.0 component must be used, isolate it as a standalone service/container communicating over a well-defined IPC/HTTP boundary (not sharing memory or internal data structures), and comply with AGPL-3.0 Section 13 for any modifications made to that isolated component itself (subject to legal counsel review).

---

## 4. SPDX Integration & Verification

- **`LICENSE`**: Official Apache License 2.0 text added at repository root.
- **`NOTICE`**: Attribution notice added at repository root.
- **SPDX Headers**: All project source files include `// SPDX-License-Identifier: Apache-2.0` on line 1:
  - `src/index.js`
  - `src/db.js`
- **Verification**:
  - `head -n 1 src/*.js` confirms `// SPDX-License-Identifier: Apache-2.0` in all source files.
  - `package.json` sets `"license": "Apache-2.0"`.
