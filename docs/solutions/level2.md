# Level 2 Solution: Rogue Access Point (Year 2027)

## Threat Analysis
Field teams are connecting to Headquarters from untrusted networks (hotels, airports, conferences). The Clockbreakers operate rogue access points (APs) and compromised ISP transits to capture the complete authentication and VPN session initiation packets.

## Cryptographic Gap
Multi-Factor Authentication (MFA) and digital certificate exchange (RSA/ECDSA signatures) answer the authentication question ("is this user really Dr. Chen?"). However, they do not secure the transport keys. If the VPN client still relies on classical key exchange (ECDH) for confidentiality, the session is recorded and will be decrypted in 2065.

## Solution
*   **Correct Choice:** **Option B** — *Deploy Cisco Secure Client with hybrid PQC key exchange and enable hybrid IKEv2 on the HQ ASA head-end.*
*   **Rationale:**
    - Transport security depends on both endpoints negotiating compatible parameters.
    - Upgrading only the ASA concentrator would cause it to fall back to classical ECDH for legacy AnyConnect clients.
    - Upgrading both the client (Cisco Secure Client) and the head-end head-concentrator ensures they negotiate a hybrid quantum-safe VPN tunnel (ECDH + ML-KEM).
