# Level 8 Solution: Quantum Key Distribution (Year 2035)

## Threat Analysis
By 2035, KGRN has migrated to PQC. Next, a Quantum Key Distribution (QKD) link is activated between Headquarters and Meridian Quantum Lab. However, QKD generates keys using photon states over dark fiber but does not authenticate the endpoints.

## Cryptographic Gap
QKD distributes symmetric keys with information-theoretic security (provably secure by physics). However, QKD does not provide identity authentication. An active adversary (Man-in-the-Middle) can splice the QKD fiber link, establish separate unauthenticated QKD exchanges with both ends, and intercept all traffic transparently.

## Solution
*   **Correct Choice:** **Option B** — *Feed QKD keys and QRNG entropy into a Quantum Key Management Service through existing HSM interfaces to VPN gateways, firewalls and SD-WAN edge; authenticate QKD endpoints with ML-DSA; keep hybrid PQC carrying application traffic; upgrade NTP/PTP to PQC-authenticated time.*
*   **Rationale:**
    - Physics (QKD) and mathematics (PQC) must be combined.
    - Post-quantum signatures (ML-DSA) authenticate the identity of the QKD endpoints to prevent Man-in-the-Middle splicing attacks.
    - Feeding these keys into the agile HSM architecture created during the 2026 upgrades ensures seamless, zero-downtime key distribution across the SD-WAN edge.
