// src/data/levels.js
// Symmetrical Node and Link definitions representing Keystone Global Research Network (KGRN)
// and all 8 levels of TimeLock-Q rearranged in chronological node-first order.
//
// MULTI-TARGET SYSTEM:
// Each level now has a `targets` array. Every target has its own MCQ (question, options, etc.).
// The first target is the PRIMARY objective; the rest are SECONDARY.
// All targets must be fixed before the security wave can start.

export const GLOBAL_NODES = {
  hq: {
    id: 'hq',
    name: 'Keystone Citadel HQ',
    x: 50.1,
    y: 43.0,
    type: 'hq',
    icon: '⚛️',
    desc: 'Core routing hub, CUCM, WebEx, ISE policy server, and root CA anchor.',
    sprite: null
  },
  aurora: {
    id: 'aurora',
    name: 'Aurora Research Center',
    x: 17.5,
    y: 73.9,
    type: 'site',
    icon: '🔬',
    desc: 'Conducts classified quantum physics and coherence modeling datasets.',
    sprite: null
  },
  meridian: {
    id: 'meridian',
    name: 'Meridian Quantum Lab',
    x: 67.0,
    y: 31.3,
    type: 'site',
    icon: '🌌',
    desc: 'Quantum cryptography prototyping, EAP-TLS authentication, campus 802.1X.',
    sprite: null
  },
  helix: {
    id: 'helix',
    name: 'Helix Island Genetics Center',
    x: 74.0,
    y: 66.8,
    type: 'site',
    icon: '🧬',
    desc: 'Stores genomic archives and runs high-performance cloud replication pipelines.',
    sprite: null
  },
  horizon: {
    id: 'horizon',
    name: 'Horizon Defense Monitoring Center',
    x: 57.6,
    y: 62.2,
    type: 'site',
    icon: '📡',
    desc: 'Monitors early space warning missions and hosts live operations telemetry.',
    sprite: null
  },
  stormline: {
    id: 'stormline',
    name: 'Stormline Mobile Command',
    x: 19.2,
    y: 34.1,
    type: 'site',
    icon: '🚛',
    desc: 'Roaming command vehicle. Connects via satellite / LTE backup on legacy hardware.',
    sprite: null
  },
  remote: {
    id: 'remote',
    name: 'Remote Users & Hotels',
    x: 30.8,
    y: 25.6,
    type: 'site',
    icon: '🏨',
    desc: 'Field teams and off-site executives connecting via Cisco AnyConnect VPN client.',
    sprite: '/assets/node_remote_hotel.png'
  },
  cloud: {
    id: 'cloud',
    name: 'AWS & Azure Cloud Hubs',
    x: 86.8,
    y: 23.6,
    type: 'cloud',
    icon: '☁️',
    desc: 'Third-party cloud infrastructure hosting large-scale genetics computation.',
    sprite: '/assets/node_cloud_infra.png'
  }
};

export const GLOBAL_LINKS = [
  { id: 'hq-aurora', from: 'hq', to: 'aurora', name: 'HQ ↔ Aurora Link' },
  { id: 'hq-meridian', from: 'hq', to: 'meridian', name: 'HQ ↔ Meridian Link' },
  { id: 'hq-helix', from: 'hq', to: 'helix', name: 'HQ ↔ Helix Link' },
  { id: 'hq-horizon', from: 'hq', to: 'horizon', name: 'HQ ↔ Horizon Link' },
  { id: 'hq-stormline', from: 'hq', to: 'stormline', name: 'HQ ↔ Stormline Link' },
  { id: 'hq-remote', from: 'hq', to: 'remote', name: 'HQ ↔ Remote Users Link' },
  { id: 'hq-cloud', from: 'hq', to: 'cloud', name: 'HQ ↔ Cloud backbone Link' },
  { id: 'helix-cloud', from: 'helix', to: 'cloud', name: 'Helix ↔ Cloud Link' },
  { id: 'stormline-horizon', from: 'stormline', to: 'horizon', name: 'Stormline ↔ Horizon Link' }
];

export const LEVELS = [
  {
    id: 1,
    year: 2026,
    title: "The Signature You Cannot Check",
    subtitle: "PKI root CA compromise — Citadel CA",
    threatBadge: "ROOT COMPROMISE",
    threatColor: "#a855f7",
    ledgerWeight: 1.5,
    focusNodes: ['hq', 'aurora', 'meridian'],
    focusLinks: ['hq-aurora', 'hq-meridian'],
    briefing: `The compromise is retroactive. In Q4 2026, the ISE root CA performed a batch of signing operations on the tape. In 2065, the Clockbreakers factored the RSA-4096 modulus out and recovered the root private key.\n\nThey now mint backdated, validly-signed certificates for forged badges.`,
    solutionSteps: [
      "Click the red highlighted Keystone Citadel HQ node on the map.",
      "In the Config Console, read the situation briefing and solve the MCQ.",
      "Then click the red HQ ↔ Aurora link to secure that tunnel too.",
      "Once all red elements are green, click 'Start Security Wave'."
    ],
    targets: [
      {
        type: 'node',
        id: 'hq',
        label: 'Citadel Root CA',
        guide: "If a Root CA private key is compromised, the attacker can sign new certificates that validate correctly. To secure the network, you must establish a new Root CA using a post-quantum signature algorithm (ML-DSA / Dilithium) and cross-sign it to allow phased migration.",
        situation: "Four badges. All read M. VOSS. All RSA-4096. All chain to your root. All valid. Three are forged, but ISE accepts all four.",
        question: "An adversary holds your root key. All certificates validate. What do you do?",
        options: [
          {
            id: "A",
            text: "Revoke and reissue all KGRN certificates from the existing RSA root, and cut lifetimes to 90 days.",
            isCorrect: false,
            isIgnore: false,
            feedback: "You are reissuing from the compromised root. The Clockbreakers hold that key. Every new certificate you mint, they can mint too, ten seconds later. Short lifetimes are valuable once your root is quantum-safe, but layered on a forged root they do nothing."
          },
          {
            id: "B",
            text: "Enable CRL/OCSP checking on ISE and alert on any certificate not in the issuance database.",
            isCorrect: false,
            isIgnore: false,
            feedback: "They hold the root key, so they can craft certificates whose serials collide with legitimate issuance, or present certificates where OCSP soft-fails. Revocation assumes the CA is trustworthy. Here the CA itself is the compromise."
          },
          {
            id: "C",
            text: "Stand up an ML-DSA (Dilithium) root CA alongside the RSA root, cross-signed, and reissue.",
            isCorrect: true,
            isIgnore: false,
            feedback: "Once they hold the root private key, the RSA hierarchy has no authority. ML-DSA rests on lattice problems that Shor's algorithm cannot solve. Cross-signing the new ML-DSA root against the RSA root makes this a gradual migration, and the forgeries carry no Dilithium signature, making them immediately visible."
          },
          {
            id: "D",
            text: "(Ignore) Certificates are validating correctly — there is no evidence of a problem.",
            isCorrect: false,
            isIgnore: true,
            feedback: "'Validating correctly' is the symptom, not the absence of a problem. Under a root CA compromise, correct validation is expected. Waiting for evidence means waiting for a signal your instrumentation is structurally incapable of producing."
          }
        ]
      },
      {
        type: 'link',
        id: 'hq-aurora',
        label: 'HQ ↔ Aurora Tunnel',
        guide: "With the root CA compromised, all tunnels authenticated by RSA certificates are at risk. The HQ-Aurora link must be upgraded to hybrid key exchange to prevent harvest-now-decrypt-later attacks on its traffic.",
        situation: "The HQ ↔ Aurora tunnel uses certificates signed by the compromised RSA root. Traffic on this link is being passively recorded.",
        question: "How do you secure the HQ-Aurora tunnel given the compromised root CA?",
        options: [
          {
            id: "A",
            text: "Re-authenticate the tunnel using the new ML-DSA certificates and enable hybrid IKEv2 (ECDH + ML-KEM).",
            isCorrect: true,
            isIgnore: false,
            feedback: "Correct. The tunnel must use the new post-quantum root for authentication and hybrid key exchange to prevent future decryption of recorded traffic. This leverages the ML-DSA root you just established."
          },
          {
            id: "B",
            text: "Increase the AES key size from 128 to 256 bits on the existing tunnel.",
            isCorrect: false,
            isIgnore: false,
            feedback: "AES-256 is quantum-resistant for symmetric encryption, but the key exchange is the vulnerability. If the ECDH key exchange is broken by Shor's algorithm, the attacker recovers the AES session key regardless of its size."
          },
          {
            id: "C",
            text: "Add an additional firewall rule to restrict traffic on this tunnel.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Firewall rules control access, not cryptographic strength. The adversary is passively recording traffic, not actively intruding. Access control cannot solve a key exchange vulnerability."
          },
          {
            id: "D",
            text: "(Ignore) The tunnel is working fine — focus on the CA first.",
            isCorrect: false,
            isIgnore: true,
            feedback: "The CA fix enables new certificates, but the tunnel must actively adopt them. An upgraded CA with an unchanged tunnel is like changing locks without installing the new keys in the doors."
          }
        ]
      }
    ],
    mapAssets: {
      attackOverlays: [
        { sprite: "/assets/vector_internal_compromise.png", cx: "50%", cy: "43%", size: 72 }
      ],
      challengeModal: "/assets/modal_forged_badges.png"
    }
  },
  {
    id: 2,
    year: 2026,
    title: "The Call Was Coming from Inside",
    subtitle: "Firmware supply chain + PRNG failure — HQ Internal",
    threatBadge: "INTERNAL COMPROMISE",
    threatColor: "#a855f7",
    ledgerWeight: 1.2,
    focusNodes: ['hq', 'stormline'],
    focusLinks: ['hq-stormline'],
    briefing: `September 2026. The Clockbreakers recover the firmware code-signing private key from a 2026 signing session on the tape. They sign a tampered, valid IOS-XE image, backdate it, and inject it during a routine patch window.\n\nAlso, your random number generator isn't: the PRNG seed is derived from uptime and MAC address.`,
    solutionSteps: [
      "Click the red highlighted Keystone Citadel HQ node on the map.",
      "Solve the PRNG/firmware MCQ to secure the node.",
      "Then click the red HQ ↔ Stormline link to secure that connection.",
      "Once all red elements are green, click 'Start Security Wave'."
    ],
    targets: [
      {
        type: 'node',
        id: 'hq',
        label: 'HQ Firmware & PRNG',
        guide: "Predictable PRNGs expose keys mathematically. The solution is to install a QRNG (Quantum Random Number Generator) using hardware entropy. In addition, migrating code-signing to ML-DSA signatures blocks forged firmware injection.",
        situation: "A validly-signed malicious firmware image is deployed across KGRN, and key generation uses a predictable PRNG. What is the root fix?",
        question: "Select the correct patch to close the local firmware and PRNG gap:",
        options: [
          {
            id: "A",
            text: "Deploy a crypto-audit SIEM that logs every handshake and alerts on classical-only negotiation.",
            isCorrect: false,
            isIgnore: false,
            feedback: "The crypto-audit SIEM is genuinely valuable, but here it detects nothing. The firmware signature was valid. The TLS handshakes were normal. The PRNG produced numbers that look random. Detection instruments find deviations; this attack is indistinguishable from expected behavior."
          },
          {
            id: "B",
            text: "Enable TrustSec micro-segmentation with Security Group Tags so a compromised device cannot reach Horizon Defense telemetry.",
            isCorrect: false,
            isIgnore: false,
            feedback: "TrustSec micro-segmentation limits lateral movement. But the compromised device is the switch, running with the device's legitimate identity. Containment is not a substitute for integrity."
          },
          {
            id: "C",
            text: "Install QRNG-backed HSMs at HQ, re-key from certified quantum entropy, migrate code-signing to ML-DSA, and move SSH/TACACS+/HTTPS to PQC-TLS 1.3.",
            isCorrect: true,
            isIgnore: false,
            feedback: "Two failures, one root. The predictable PRNG means every key generated is reconstructible without breaking any algorithm. QRNG-backed HSMs replace guessable entropy with certified quantum randomness. Code-signing must move to ML-DSA to prevent permanent, undetectable supply-chain forgeing."
          },
          {
            id: "D",
            text: "(Ignore) The data centre is internal and behind ASA/FirePOWER — external harvest is the real threat.",
            isCorrect: false,
            isIgnore: true,
            feedback: "The signing key was harvested in 2026 from a link you may have left classical. The PRNG weakness is a design flaw in your own silicon. FirePOWER inspects traffic for threats; it does not inspect your entropy source. Perimeter defence assumes the threat crosses it. This one shipped with the hardware."
          }
        ]
      },
      {
        type: 'link',
        id: 'hq-stormline',
        label: 'HQ ↔ Stormline Tunnel',
        guide: "With compromised firmware at HQ, the tunnel connecting HQ to Stormline carries traffic from a potentially tampered router. The tunnel key exchange must be upgraded to hybrid PQC to prevent harvest of its sessions.",
        situation: "The HQ ↔ Stormline tunnel originates from a router running compromised firmware with a weak PRNG. Sessions are predictable.",
        question: "How do you secure the Stormline tunnel given the firmware compromise?",
        options: [
          {
            id: "A",
            text: "Enable hybrid IKEv2 (ECDH + ML-KEM) on the tunnel and rotate all session keys using the new QRNG entropy source.",
            isCorrect: true,
            isIgnore: false,
            feedback: "Correct. With QRNG providing true randomness and hybrid key exchange protecting against quantum attacks, the tunnel's sessions become resistant to both PRNG prediction and future quantum decryption."
          },
          {
            id: "B",
            text: "Increase the frequency of key rotation to every 5 minutes.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Faster rotation of keys generated from a predictable PRNG just produces more predictable keys faster. The entropy source is the problem, not the rotation interval."
          },
          {
            id: "C",
            text: "Route Stormline traffic through a different intermediate router.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Rerouting avoids the compromised router but doesn't fix the cryptographic vulnerability. The new route still uses classical key exchange that can be harvested and broken by quantum computers."
          },
          {
            id: "D",
            text: "(Ignore) Stormline is a mobile unit — its traffic is low priority.",
            isCorrect: false,
            isIgnore: true,
            feedback: "Stormline carries tactical command data with long-term intelligence value. Low volume does not mean low value. A single compromised session can expose operational patterns."
          }
        ]
      }
    ],
    mapAssets: {
      attackOverlays: [
        { sprite: "/assets/vector_internal_compromise.png", cx: "50%", cy: "43%", size: 72 }
      ],
      challengeModal: null
    }
  },
  {
    id: 3,
    year: 2027,
    title: "The Tap That Isn't an Attack",
    subtitle: "Passive fibre intercept — HQ ↔ Aurora",
    threatBadge: "PASSIVE TAP",
    threatColor: "#ef4444",
    ledgerWeight: 2.2,
    focusNodes: ['hq', 'aurora'],
    focusLinks: ['hq-aurora'],
    briefing: `March 2027. The Clockbreakers splice a passive optical tap into the MPLS provider's fibre hand-off. No alarm fires. No packet is modified. No intrusion is detectable by ASA FirePOWER.\n\nThey are copying ciphertext to disk, preparing to ship it to 2065.`,
    solutionSteps: [
      "Click the red highlighted HQ ↔ Aurora link on the map.",
      "In the Config Console, read the situation briefing.",
      "Solve the countermeasure puzzle by choosing Option C: 'Enable hybrid IKEv2 key exchange: ECDH P-384 + ML-KEM-1024 (RFC 9370).'",
      "Click the green 'Start Security Wave' button in the scenario panel on the right."
    ],
    targets: [
      {
        type: 'link',
        id: 'hq-aurora',
        label: 'HQ ↔ Aurora Fibre Link',
        guide: "Under a Harvest-Now-Decrypt-Later (HNDL) attack, adversaries capture current ciphertext to decrypt later. Standard Perfect Forward Secrecy (ephemeral ECDH) does not protect against this because Shor's algorithm can break the key exchange itself. The solution is hybrid key exchange: mixing classical ECDH with lattice-based ML-KEM (Kyber).",
        situation: "Aurora's tunnel is textbook: IKEv2, P-384, PFS enabled, AES-256, certificates valid. Yet in 2065, adversaries are reading its data aloud. The Aurora tunnel has Perfect Forward Secrecy. What do you do?",
        question: "Select the correct patch to close the HNDL gap on this tunnel:",
        options: [
          {
            id: "A",
            text: "Do nothing — PFS means each session key is destroyed after use, so recorded traffic is unrecoverable.",
            isCorrect: false,
            isIgnore: false,
            feedback: "PFS protects you from key compromise later. But HNDL is different. The Clockbreakers recorded the ECDH exchange itself, and Shor's algorithm recovers the ephemeral private value directly from the public values. PFS protects the key at rest; it does nothing for key exchange in flight."
          },
          {
            id: "B",
            text: "Rotate the IPSec rekey interval from 8 hours to 15 minutes to shrink the exposure window.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Against a classical adversary, meaningful. Against a Titan-Class engine breaking each exchange in seconds, it just multiplies CPU load and renegotiation failure rates. Faster rotation of a broken algorithm is still a broken algorithm."
          },
          {
            id: "C",
            text: "Enable hybrid IKEv2 key exchange: ECDH P-384 + ML-KEM-1024 (RFC 9370).",
            isCorrect: true,
            isIgnore: false,
            feedback: "RFC 9370 lets IKEv2 carry multiple key exchanges. The session key is derived from both ECDH P-384 and ML-KEM-1024. An attacker must break both to recover it. Shor's algorithm has no purchase on the lattice problem underneath ML-KEM. The recorded 2026 handshake stays sealed forever."
          },
          {
            id: "D",
            text: "(Ignore) Aurora is behind MPLS — a private carrier circuit. Deprioritise it.",
            isCorrect: false,
            isIgnore: true,
            feedback: "MPLS is private but not encrypted. The tap is inside the carrier's facility, invisible to your monitoring. 'It's on MPLS' is a statement about routing, not confidentiality. Every Gold Flag design decision assumed the MPLS path is untrusted."
          }
        ]
      }
    ],
    mapAssets: {
      attackOverlays: [
        { sprite: "/assets/vector_passive_tap.png", cx: "34%", cy: "58%", size: 56 }
      ],
      challengeModal: null
    }
  },
  {
    id: 4,
    year: 2028,
    title: "The Field Team in a Hotel",
    subtitle: "Remote AnyConnect intercept — Field ↔ HQ",
    threatBadge: "ROGUE ACCESS POINT",
    threatColor: "#ef4444",
    ledgerWeight: 1.8,
    focusNodes: ['hq', 'remote'],
    focusLinks: ['hq-remote'],
    briefing: `August 2028. The Clockbreakers operate hostile Wi-Fi: conference centre APs, hotel networks, and one compromised ISP transit provider.\n\nThey capture full AnyConnect session establishment — the IKEv2 SA_INIT, certificate exchange, everything, planning to decrypt it in 2065.`,
    solutionSteps: [
      "Click the red highlighted HQ ↔ Remote Users link on the map.",
      "In the Config Console, read the situation briefing.",
      "Solve the countermeasure puzzle by choosing Option B: 'Deploy Cisco Secure Client with hybrid PQC key exchange...'.",
      "Click the green 'Start Security Wave' button."
    ],
    targets: [
      {
        type: 'link',
        id: 'hq-remote',
        label: 'HQ ↔ Remote VPN',
        guide: "Rogue Access Points capture VPN handshakes. Since the transport layer is quantum-vulnerable, multi-factor authentication and RSA certificates only authenticate identity; they do not prevent decryption of session traffic. Enabling hybrid PQC (ML-KEM) key exchange on both client and concentrator secures the session.",
        situation: "Field teams connect from wherever the mission is: hotels, airports, research vessels. Every session is on the tape.",
        question: "Remote-access VPN sessions are being harvested. Which action closes the HNDL gap?",
        options: [
          {
            id: "A",
            text: "Enforce certificate + MFA on every AnyConnect login and shorten idle timeout to 5 minutes.",
            isCorrect: false,
            isIgnore: false,
            feedback: "MFA and certificates answer 'is this really Dr. Chen?' But HNDL doesn't impersonate — it records the real, correctly-authenticated session. Perfect authentication over a quantum-broken key exchange produces perfectly-attributed plaintext. Authentication and confidentiality are orthogonal."
          },
          {
            id: "B",
            text: "Deploy Cisco Secure Client with hybrid PQC key exchange and enable hybrid IKEv2 on the HQ ASA head-end.",
            isCorrect: true,
            isIgnore: false,
            feedback: "The client is half the cryptosystem. Upgrading only the ASA head-end achieves nothing — the negotiation lands on whatever both ends support. Upgrading client and ASA to hybrid means the exchange itself is ML-KEM-protected, while legacy clients can still connect during rollout."
          },
          {
            id: "C",
            text: "Force all remote users through a corporate jump host and block split tunnelling.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Jump hosts control where traffic goes, not the crypto protecting it in transit. The tunnel from the hotel to the jump host still crosses hostile Wi-Fi, still negotiates ECDH, and still lands on the tape. Network architecture cannot fix a cryptographic problem."
          },
          {
            id: "D",
            text: "(Ignore) Remote sessions are short-lived and low-volume — the site-to-site tunnels carry the real data.",
            isCorrect: false,
            isIgnore: true,
            feedback: "Volume is the wrong metric; value density is the right one. Remote sessions carry mission intelligence, credentials, and field coordination — low volume, extremely high value. A single harvested session in 2065 can expose an operation."
          }
        ]
      }
    ],
    mapAssets: {
      attackOverlays: [
        { sprite: "/assets/vector_hostile_wifi.png", cx: "31%", cy: "26%", size: 64 }
      ],
      challengeModal: null
    }
  },
  {
    id: 5,
    year: 2029,
    title: "Somebody Else's Computer",
    subtitle: "Cloud tunnel harvest — Helix ↔ AWS/Azure",
    threatBadge: "BACKBONE TAP",
    threatColor: "#ef4444",
    ledgerWeight: 1.6,
    focusNodes: ['helix', 'cloud', 'hq'],
    focusLinks: ['helix-cloud', 'hq-cloud'],
    briefing: `May 2029. The Clockbreakers buy access to a tier-1 Internet backbone transit point. Helix replicates 400 TB of genomic data every night across the public Internet to the cloud.\n\nA genome does not have a secrecy horizon. It has descendants.`,
    solutionSteps: [
      "Click the red Helix ↔ Cloud link to secure the genomic data pipeline.",
      "Then click the red HQ ↔ Cloud link to secure the backbone connection.",
      "Once all red elements are green, click 'Start Security Wave'."
    ],
    targets: [
      {
        type: 'link',
        id: 'helix-cloud',
        label: 'Helix ↔ Cloud Pipeline',
        guide: "When a third-party gateway does not support hybrid PQC tunnels, you must encrypt the files at the application layer with a PQC-safe KEM before transmission. This compensating control ensures that if the tunnel is decrypted, the genomic payloads remain secure.",
        situation: "Helix's cloud tunnels are harvested. Your provider's VPN gateway does not yet support hybrid key exchange. What do you do?",
        question: "How do you protect Helix's genomic payloads crossing the public cloud link?",
        options: [
          {
            id: "A",
            text: "Wait for AWS and Azure to ship hybrid IKEv2, then enable it on both ends.",
            isCorrect: false,
            isIgnore: false,
            feedback: "'Wait for the vendor' is the worst answer. The data with the longest secrecy horizon in KGRN is crossing a tapped backbone tonight. Every night you wait is 400 TB permanently added to the 2065 archive. You cannot retroactively encrypt a recording."
          },
          {
            id: "B",
            text: "Encrypt the genomic datasets at the application layer with a PQC-safe KEM before they enter the tunnel, and enable hybrid on the tunnel when the provider supports it.",
            isCorrect: true,
            isIgnore: false,
            feedback: "When you cannot fix the transport, stop depending on it. Encrypting the payload with a PQC KEM before it enters the tunnel means the tunnel's key exchange no longer protects your secret. The Clockbreakers harvest the tunnel and recover your ML-KEM ciphertext. This is a compensating control."
          },
          {
            id: "C",
            text: "Move Helix's workloads off cloud entirely and back to the HQ data centre.",
            isCorrect: false,
            isIgnore: false,
            feedback: "This trades a cryptographic problem for an operational catastrophe. Helix's genomic pipeline exists in cloud because HQ lacks compute. You'd halt genomics research across KGRN, violating the Gold Flag design constraint that missions continue."
          },
          {
            id: "D",
            text: "(Ignore) The tunnel is AES-256 encrypted — symmetric crypto is quantum-resistant.",
            isCorrect: false,
            isIgnore: true,
            feedback: "AES-256 is quantum-resistant. The problem is how both ends agreed on the AES key. That agreement happened via ECDH, in the clear, on the tape. Shor's algorithm reads it, and once the attacker derives the session key, AES-256 decrypts it for them."
          }
        ]
      },
      {
        type: 'link',
        id: 'hq-cloud',
        label: 'HQ ↔ Cloud Backbone',
        guide: "The HQ-Cloud backbone carries management traffic and secondary data replication. With the Helix-Cloud link secured at the application layer, the backbone must also be upgraded to prevent harvest of management sessions.",
        situation: "The HQ ↔ Cloud backbone carries orchestration commands and replication metadata. This traffic is also on the tape.",
        question: "The Helix pipeline is secured, but the HQ-Cloud backbone is still classical. What do you do?",
        options: [
          {
            id: "A",
            text: "Enable hybrid IKEv2 (ECDH + ML-KEM) on the HQ-Cloud backbone and re-authenticate with ML-DSA certificates.",
            isCorrect: true,
            isIgnore: false,
            feedback: "Correct. The backbone carries management traffic that reveals network topology and orchestration patterns. Hybrid key exchange with post-quantum authentication closes the HNDL gap on this critical link."
          },
          {
            id: "B",
            text: "Restrict the backbone to only carry encrypted application-layer payloads.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Application-layer encryption protects payload content but not metadata, headers, or connection patterns. The tunnel itself must be quantum-safe to prevent traffic analysis and session reconstruction."
          },
          {
            id: "C",
            text: "Move all cloud management to a separate out-of-band network.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Out-of-band management reduces attack surface but the traffic still needs encryption. If the out-of-band network uses classical key exchange, it's equally vulnerable to harvest."
          },
          {
            id: "D",
            text: "(Ignore) Management traffic has no long-term secrecy value.",
            isCorrect: false,
            isIgnore: true,
            feedback: "Management traffic reveals network topology, access patterns, and credential exchanges. In 2065, this information enables targeted attacks on infrastructure that may still be in service."
          }
        ]
      }
    ],
    mapAssets: {
      attackOverlays: [
        { sprite: "/assets/vector_passive_tap.png", cx: "80%", cy: "45%", size: 56 }
      ],
      challengeModal: null
    }
  },
  {
    id: 6,
    year: 2030,
    title: "The Box That Cannot Be Fixed",
    subtitle: "Satellite broadcast harvest — Stormline ↔ Horizon",
    threatBadge: "HARDWARE DEAD-END",
    threatColor: "#f59e0b",
    ledgerWeight: 1.9,
    focusNodes: ['stormline', 'horizon', 'hq'],
    focusLinks: ['stormline-horizon', 'hq-horizon'],
    briefing: `February 2030. The Clockbreakers park a satellite dish under Stormline Mobile Command's broadcast footprint. Exposure is 10/10.\n\nStormline's legacy ASA hardware lacks the silicon and memory instructions to execute ML-KEM. Swapping it takes Horizon Defense's live telemetry down for six days during an active mission.`,
    solutionSteps: [
      "Click the red Stormline ↔ Horizon link on the map.",
      "Solve the MCQ to deploy compensating controls on legacy hardware.",
      "Then click the red HQ ↔ Horizon link to secure that tunnel too.",
      "Once all red elements are green, click 'Start Security Wave'."
    ],
    targets: [
      {
        type: 'link',
        id: 'stormline-horizon',
        label: 'Stormline ↔ Horizon Satellite Link',
        guide: "Legacy hardware cannot run lattice-based PQC without causing network outages during hardware swaps. Mixing a post-quantum pre-shared key (RFC 8784) into IKEv2 provides physics-based quantum security over existing hardware without downtime.",
        situation: "Stormline's hardware cannot support PQC and replacing it interrupts a live mission. What do you do?",
        question: "Stormline's hardware is at a dead end. Choose the correct deployment countermeasure:",
        options: [
          {
            id: "A",
            text: "Replace the Stormline crypto hardware immediately — accept the six-day Horizon Defense outage.",
            isCorrect: false,
            isIgnore: false,
            feedback: "It is the technically correct fix, but it's still wrong. Taking Horizon Defense offline for six days mid-operation is an outage you inflicted on yourself — indistinguishable from a successful denial-of-service. Uptime is a security property; do not break your own network trying to protect it."
          },
          {
            id: "B",
            text: "Apply compensating controls now — hourly symmetric rekey from a PQC-derived key pool (RFC 8784), strict ACLs isolating Stormline, and data policy prohibiting long-horizon research — then swap hardware at the next gap.",
            isCorrect: true,
            isIgnore: false,
            feedback: "RFC 8784 lets IKEv2 mix a post-quantum pre-shared key into the session key derivation, which is quantum-safe if the PSK was distributed out of band. Strict segmentation limits blast radius, and the data policy keeps long-horizon research off the link. This buys you the right to schedule."
          },
          {
            id: "C",
            text: "Route Stormline traffic through the HQ VPN concentrator so it inherits HQ's hybrid PQC tunnel.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Backhauling Stormline through HQ does nothing about the first hop. Stormline's uplink to the satellite is still ECDH on 2015 silicon, broadcast to everyone under the footprint, and harvested. E2E encryption protects the leg it runs on, not the legs upstream."
          },
          {
            id: "D",
            text: "(Ignore) Stormline carries tactical data with a short useful life — by 2065 it's history.",
            isCorrect: false,
            isIgnore: true,
            feedback: "Some Stormline traffic is short-lived. But the link also carries mission structure, unit identities, personnel, cryptographic material, and operational patterns. Secrecy horizon is 30 years, not 3."
          }
        ]
      },
      {
        type: 'link',
        id: 'hq-horizon',
        label: 'HQ ↔ Horizon Defense Link',
        guide: "Horizon Defense carries live telemetry from early warning systems. With Stormline's satellite link secured via compensating controls, the HQ-Horizon backbone must also be hardened to prevent harvest of defense monitoring data.",
        situation: "The HQ ↔ Horizon tunnel carries live defense telemetry. This data has a 40-year secrecy horizon.",
        question: "How do you secure the Horizon Defense backbone?",
        options: [
          {
            id: "A",
            text: "Enable hybrid IKEv2 with ML-KEM on the HQ-Horizon tunnel and deploy ML-DSA authenticated certificates.",
            isCorrect: true,
            isIgnore: false,
            feedback: "Correct. Unlike Stormline, the HQ-Horizon infrastructure supports modern silicon. Full hybrid PQC deployment is possible and necessary given the 40-year secrecy requirement of defense telemetry data."
          },
          {
            id: "B",
            text: "Apply the same RFC 8784 compensating controls used for Stormline.",
            isCorrect: false,
            isIgnore: false,
            feedback: "RFC 8784 is a compensating control for hardware that cannot run PQC. HQ-Horizon hardware supports full hybrid PQC. Using a weaker compensating control when a full fix is available is an unnecessary compromise."
          },
          {
            id: "C",
            text: "Encrypt telemetry at the application layer and leave the tunnel as-is.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Application-layer encryption is a good defense-in-depth measure, but metadata, connection patterns, and session headers remain exposed. The tunnel must be upgraded for comprehensive protection."
          },
          {
            id: "D",
            text: "(Ignore) Horizon is an internal link — external threats cannot reach it.",
            isCorrect: false,
            isIgnore: true,
            feedback: "Internal does not mean safe. The Clockbreakers already demonstrated backbone tap capability. Any link carrying long-horizon data must be treated as potentially surveilled."
          }
        ]
      }
    ],
    mapAssets: {
      attackOverlays: [],
      challengeModal: null
    }
  },
  {
    id: 7,
    year: 2032,
    title: "The Polite Negotiation",
    subtitle: "Network-wide downgrade attack — active link check",
    threatBadge: "DOWNGRADE ATTACK",
    threatColor: "#f59e0b",
    ledgerWeight: 1.4,
    focusNodes: ['hq', 'aurora', 'remote'],
    focusLinks: ['hq-aurora', 'hq-remote'],
    briefing: `June 2032. The Clockbreakers stop being passive. A relay inserted at the MPLS hand-off strips the ML-KEM proposal from IKEv2 SA_INIT messages in transit.\n\nBoth ASAs see a peer that appears not to support PQC and fall back to ECDH P-384, establishing a clean classical tunnel. For six weeks, your network has silently fallen back.`,
    solutionSteps: [
      "Click the red HQ ↔ Aurora link to deploy crypto-audit SIEM visibility.",
      "Then click the red HQ ↔ Remote link to harden that tunnel against downgrade.",
      "Once all red elements are green, click 'Start Security Wave'."
    ],
    targets: [
      {
        type: 'link',
        id: 'hq-aurora',
        label: 'HQ ↔ Aurora (Downgrade Target)',
        guide: "Downgrade relays strip PQC proposals to force fallback to classical tunnels. Disabling fallback network-wide instantly causes unmigrated segments to fail. The correct approach is using a crypto-audit SIEM for visibility, then selectively disabling fallback.",
        situation: "A downgrade relay is stripping PQC proposals and your tunnels are silently falling back to classical. What do you do?",
        question: "How do you mitigate the active downgrade threat without disconnecting legacy nodes?",
        options: [
          {
            id: "A",
            text: "Deploy the crypto-audit SIEM to log every handshake and alert on classical-only negotiation, then disable classical fallback on each fully-confirmed migrated segment.",
            isCorrect: true,
            isIgnore: false,
            feedback: "Order matters: visibility first, enforcement second. The SIEM tells you which segments are actually negotiating PQC. Then you disable fallback on confirmed segments, making each downgrade-proof without dropping connections. You cannot safely disable what you cannot see."
          },
          {
            id: "B",
            text: "Disable classical fallback network-wide immediately — force PQC or no connection.",
            isCorrect: false,
            isIgnore: false,
            feedback: "The right action in the wrong order. Disabling fallback everywhere at once means every device that genuinely cannot do PQC (like Stormline command under compensating controls) drops immediately. This is a reckless cutover."
          },
          {
            id: "C",
            text: "Pin each site's expected cipher suite in ASA configuration and alert on mismatch.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Pinning is good hardening, but it's per-device configuration for a network-wide problem. You'd be hand-maintaining expected-suite lists across hundreds of routers. Worse, nothing correlates across the estate to reveal that the downgrade is systemic and adversarial."
          },
          {
            id: "D",
            text: "(Ignore) The tunnels are establishing successfully and no alarms have fired.",
            isCorrect: false,
            isIgnore: true,
            feedback: "'No alarms fired' is a statement about your instrumentation, not your security. A downgrade attack's entire purpose is to produce a successful, well-formed, correctly-logged negotiation at a weaker strength."
          }
        ]
      },
      {
        type: 'link',
        id: 'hq-remote',
        label: 'HQ ↔ Remote (Downgrade Target)',
        guide: "The downgrade relay also affects remote user VPN sessions. Remote users connecting from untrusted networks are especially vulnerable because downgraded sessions are indistinguishable from normal connections.",
        situation: "Remote user VPN sessions are also being downgraded. Field teams cannot tell their sessions have been weakened.",
        question: "How do you protect remote VPN sessions from the same downgrade attack?",
        options: [
          {
            id: "A",
            text: "Update Cisco Secure Client to require hybrid PQC negotiation and reject any session that falls back to classical-only.",
            isCorrect: true,
            isIgnore: false,
            feedback: "Correct. Client-side enforcement means the downgrade relay cannot succeed — the client refuses to establish a session without PQC. This is safe because the client was already upgraded to hybrid in Level 4."
          },
          {
            id: "B",
            text: "Add a VPN status indicator to the client UI so users can see if their session is PQC-protected.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Visibility for users is helpful but not a fix. Most users won't check a status indicator, and even if they do, they can't remediate a downgraded session. Enforcement must be automatic, not manual."
          },
          {
            id: "C",
            text: "Route all remote traffic through a secondary VPN gateway that doesn't pass through the compromised MPLS path.",
            isCorrect: false,
            isIgnore: false,
            feedback: "This assumes you know which path is compromised. The downgrade relay can be inserted at any transit point. Architectural workarounds don't fix cryptographic enforcement gaps."
          },
          {
            id: "D",
            text: "(Ignore) Remote users were already secured in Level 4.",
            isCorrect: false,
            isIgnore: true,
            feedback: "They were secured against passive harvest, but the downgrade relay is an active attack that strips the PQC proposals. A secured tunnel that can be silently downgraded is not secured."
          }
        ]
      }
    ],
    mapAssets: {
      attackOverlays: [
        { sprite: "/assets/vector_downgrade_relay.png", cx: "35%", cy: "39%", size: 64 },
        { sprite: "/assets/vector_downgrade_relay.png", cx: "58%", cy: "37%", size: 64 }
      ],
      challengeModal: null
    }
  },
  {
    id: 8,
    year: 2035,
    title: "The Future Doesn't Replace the Network",
    subtitle: "QKD integration — HQ ↔ Meridian",
    threatBadge: "FUTURE READINESS",
    threatColor: "#10b981",
    ledgerWeight: 1.0,
    focusNodes: ['hq', 'meridian'],
    focusLinks: ['hq-meridian'],
    briefing: `By 2035, KGRN runs hybrid PQC everywhere, a dual-root ML-DSA PKI, QRNG-backed HSMs, and TrustSec segmentation.\n\nAlongside it: a new quantum-safe key layer. Meridian Quantum Lab is 90 km from HQ by dark fibre — inside direct QKD range. QKD generates symmetric keys by encoding bits on single photons.`,
    solutionSteps: [
      "Click the red highlighted HQ ↔ Meridian link on the map.",
      "In the Config Console, read the situation briefing.",
      "Solve the countermeasure puzzle by choosing the correct QKD integration approach.",
      "Click the green 'Start Security Wave' button to complete the game!"
    ],
    targets: [
      {
        type: 'link',
        id: 'hq-meridian',
        label: 'HQ ↔ Meridian QKD Link',
        guide: "QKD distributes symmetric keys securely using photon states but does not authenticate endpoints. A Man-in-the-Middle can tap and impersonate. The solution is authenticating QKD using post-quantum ML-DSA signatures, stacking PQC and QKD.",
        situation: "Meridian's QKD link is live. QKD distributes keys with information-theoretic security, but it does not authenticate endpoints. A QKD link with an unauthenticated endpoint is a perfectly secure channel to an attacker. How do you integrate QKD?",
        question: "How do you deploy uninterceptable QKD keys while blocking the Man-in-the-Middle vector?",
        options: [
          {
            id: "A",
            text: "Replace the hybrid PQC tunnels between HQ and Meridian with QKD — information-theoretic security is strictly stronger than computational security.",
            isCorrect: false,
            isIgnore: false,
            feedback: "QKD doesn't authenticate. Rip out the ML-DSA-authenticated tunnels and your secure channel has no idea who it's talking to. Also, QKD only covers one link; the other four sites, the cloud, and remote users still need tunnels. Never trade a working layer for a better layer. Stack them."
          },
          {
            id: "B",
            text: "Feed QKD keys and QRNG entropy into a Quantum Key Management Service through existing HSM interfaces to VPN gateways, firewalls and SD-WAN edge; authenticate QKD endpoints with ML-DSA; keep hybrid PQC carrying application traffic; upgrade NTP/PTP to PQC-authenticated time.",
            isCorrect: true,
            isIgnore: false,
            feedback: "The future reinforces the network, it doesn't replace it. QKD distributes keys, but ML-DSA signatures provide the authentication that makes it trustworthy. The QKMS delivers keys through existing agile interfaces designed in 2026. Mathematics (PQC) and physics (QKD) must both fail before anything opens."
          },
          {
            id: "C",
            text: "Deploy QKD to all six sites, using trusted-node relays for Helix Island and Stormline.",
            isCorrect: false,
            isIgnore: false,
            feedback: "Direct QKD is range-limited to ~100-150 km of fibre. Helix is across an ocean; Stormline is on a satellite. Reaching them requires trusted-node relays — which decrypt and re-encrypt, exposing the key in plaintext at every node. That's a worse trust model than the hybrid PQC tunnels you already have."
          },
          {
            id: "D",
            text: "(Ignore) QKD is a 2040s technology — revisit when it's mature.",
            isCorrect: false,
            isIgnore: true,
            feedback: "'Revisit when mature' ignores that the 2026 decisions committed you. The QRNG-backed HSMs, the agile interfaces, the ML-DSA root — those were 2035 hooks installed in 2026 when they were cheapest. Defer now and 2035's integration becomes an expensive redesign on a live network."
          }
        ]
      }
    ],
    mapAssets: {
      attackOverlays: [],
      challengeModal: null
    }
  }
];

export default LEVELS;
