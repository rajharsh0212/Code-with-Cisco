# Project TimeLock-Q: Asset Implementation Guide

This document outlines the 2D sprites, UI overlays, and HUD elements required to build the visual state machine over the static overworld map.

## 1. Off-Map Node Sprites
These are standalone 2D icons/sprites spawned onto the map when specific levels are triggered to represent external connection points.

* **`node_remote_hotel.png`**
    * **Purpose:** Represents untrusted civilian networks where TimeLock field teams operate.
    * **Usage:** Level 2. Spawn on the edge of the map, linked to HQ Citadel.
* **`node_cloud_infra.png`**
    * **Purpose:** Represents third-party AWS/Azure data centers.
    * **Usage:** Level 4. Spawn on the map, linked to Helix Island Genetics Center via an undersea/internet line.
* **`node_satellite_relay.png`**
    * **Purpose:** Represents the geostationary satellite bouncing Stormline's telemetry.
    * **Usage:** Level 5. Spawn above the Stormline and Horizon Defense nodes.

## 2. Attack Vector Overlays (Edges & Nodes)
These are visual threat indicators spawned directly onto the graph edges (connections) or nodes to represent the Clockbreakers' attacks.

* **`vector_passive_tap.png`**
    * **Purpose:** Represents a stealthy optical splice on a carrier line.
    * **Usage:** Level 1 (HQ ↔ Aurora edge) and Level 4 (Helix ↔ Cloud edge).
* **`vector_hostile_wifi.png`**
    * **Purpose:** Represents a rogue AP or compromised ISP intercepting client traffic.
    * **Usage:** Level 2 (Placed over the `node_remote_hotel` or its edge).
* **`vector_downgrade_relay.png`**
    * **Purpose:** Represents a man-in-the-middle device stripping ML-KEM proposals.
    * **Usage:** Level 7. Spawn across all active edges on the map simultaneously.
* **`vector_internal_compromise.png`**
    * **Purpose:** Represents malicious firmware and PRNG failure.
    * **Usage:** Level 6. Spawn directly on top of the HQ Citadel node.

## 3. Challenge-Specific Modals
Images displayed in the center screen when a specific puzzle requires visual inspection.

* **`modal_forged_badges.png`** (or 4 individual badge sprites)
    * **Purpose:** The Level 3 trust model puzzle. Shows four identical, perfectly valid certificates to prove the root compromise.
    * **Usage:** Level 3. Overlay in the center of the screen when the level begins.

## 4. HUD / Interface Assets
Standard UI components for the player's dashboard.

* **`hud_reliability_meter.png`**
    * **Purpose:** The frame for the dynamic health bar (100 to 0).
    * **Usage:** Persistent UI (Top Left/Right).
* **`hud_timeline_clock.png`**
    * **Purpose:** The digital frame for the 10:00 countdown timer.
    * **Usage:** Persistent UI (Top Center).
* **`hud_harvest_ledger.png`**
    * **Purpose:** The frame for the percentage meter showing how much data the 2065 adversary has read.
    * **Usage:** Persistent UI (Below Timeline Clock).
* **`ui_debrief_card.png`**
    * **Purpose:** The background panel for displaying the text of correct/wrong answers and endings.
    * **Usage:** Center screen overlay after a choice is made.