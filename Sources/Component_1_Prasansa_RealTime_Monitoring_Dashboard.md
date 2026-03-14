# Component 1: Real-Time Monitoring Dashboard

**Assigned To:** IT22053350 / Prasansa H.G.R  
**Topic Area:** Smart IoT Pet Feeding Dashboard  
**Role:** Real-Time Monitoring UI/UX Lead  
**Component Question:** *"What is happening right now?"*

---

## 1. Component Overview

This component is the **live status and real-time monitoring interface** of the Smart IoT Pet Feeding Dashboard. It presents the current state of every sensor and the overall system health in a single glanceable view. The user lands here to answer one question fast: **is everything okay right now?**

Unlike the analytics views (which look backward at trends) or the decision-support views (which look forward with recommendations), this component is exclusively **present-tense**. It shows the bowl weight at this moment, the hopper level at this moment, whether the pet is near the bowl at this moment, and whether the device is online at this moment.

### Core Screens / Views

| Screen | Purpose |
|--------|---------|
| Live Status Overview | Single-screen dashboard showing all current sensor readings with status indicators |
| Bowl Weight Live Display | Current bowl weight in grams with visual gauge and status label (empty / partial / full) |
| Hopper Level Monitor | Current food storage level (%) with visual fill indicator and refill estimate |
| Pet Presence Indicator | PIR-driven indicator showing whether the pet is currently near the bowl |
| Latest Feeding Status Card | Summary of the most recent completed feeding event (time, consumed, duration) |
| Environmental Readings Panel | Current temperature (°C) and humidity (%) with normal-range indicators |
| Device & System Status | ESP32 connectivity, last sync timestamp, sensor health, Wi-Fi signal quality |
| Quick Status Cards Row | Compact KPI-style cards summarizing all key metrics at the top of the view |

---

## 2. UX Design Rationale & Justifications

### 2.1 Information Architecture Decisions

**Decision: Single-page "command center" layout — all live data visible without scrolling on desktop.**

*Justification:* The primary use case for real-time monitoring is a **quick status check** — an owner at work glances at the dashboard for 5–10 seconds to confirm everything is normal. This demands zero navigation and zero scrolling on desktop. The layout follows the **dashboard design pattern** used in industrial monitoring systems (SCADA, server monitoring, flight decks): all critical indicators are arranged in a single viewport with spatial consistency so users develop **spatial memory** — they always know where to look for bowl weight (top-left) vs. device status (bottom-right). This leverages the Gestalt **Principle of Proximity**: spatially grouping related sensors creates perceptual clusters that the user reads as units rather than individual data points.

**Decision: Status cards as the primary entry point, with expandable detail beneath each.**

*Justification:* The proposal states that "87% of users lack the technical expertise to interpret raw data." A status card showing "Bowl Weight: 87g — Normal" communicates more effectively than a raw number "87.5g" which requires the user to recall what constitutes a normal bowl weight. This applies **progressive disclosure** — the card surface shows the conclusion (normal/warning/critical), and tapping reveals the supporting data (exact reading, last updated time, historical comparison). This directly maps to **Shneiderman's Visual Information Seeking Mantra**: overview first (status cards), then details on demand (expanded card).

**Decision: Temporal freshness indicator on every data point ("Last updated: 3 sec ago").**

*Justification:* Real-time monitoring creates a unique trust challenge: users need confidence that what they see is actually current, not stale cached data. The proposal identifies device reliability concerns — "Wi-Fi disconnection → local buffering and automatic reconnection" is listed as a risk. Displaying data freshness explicitly builds **system trust** and addresses the Nielsen heuristic of **Visibility of System Status**. If data becomes stale (>30 seconds old), the indicator turns amber with "Stale — checking connection" to prevent users from making decisions on outdated information.

### 2.2 Visualization Selection Rationale

| Visualization | Data Mapped | Why This Chart Type |
|--------------|-------------|---------------------|
| **Radial gauge with colored zones** | Bowl weight (0–200g range) | Gauges exploit **pre-attentive spatial encoding** — the angular position of the needle maps directly to a value, while colored zones (green = normal range, amber = approaching empty, red = empty or overloaded) provide instant status without reading numbers. Research by Few (2006) shows gauge reading is approximately 40% faster than numeric-only displays for range-checking tasks. The gauge mirrors the physical mental model of a "meter" that users already understand from car dashboards and thermometers. |
| **Vertical fill bar** | Hopper food level (0–100%) | The vertical fill metaphor is a **natural semiotic mapping** — the physical hopper is a vertical container, so the digital representation mirrors reality. This follows the **directness principle** (Hutchins et al., 1985): minimizing the gulf of evaluation by making the visualization structurally isomorphic to the physical object. Users perceive "half full" in the visualization exactly as they would perceive a half-full physical container. |
| **Binary presence indicator (icon + label)** | PIR pet-detected / not-detected | Pet presence is a binary state — the visualization should be binary too. A filled paw icon (teal, "Pet Detected") vs. an outlined paw icon (gray, "No Pet") uses **iconic semiotic coding** — the paw is a direct signifier of the pet. This is faster than a text-only label because icons exploit **pre-attentive shape recognition**. The proposal's sensor list includes "PIR → Pet presence" confirming this binary data stream. |
| **Compact summary card** | Latest feeding event (consumed grams, duration, time) | The latest feeding card uses the Gestalt **Principle of Closure** — even showing just 3 data points (amount, duration, time), users perceive a complete feeding event narrative. This card is not a chart; it is structured text with visual emphasis on the consumed amount (large font, colored by status). This design choice reflects the proposal's preference for "guided decisions instead of just presenting data." |
| **Dual mini-gauge row** | Temperature (°C) and Humidity (%) | Temperature and humidity are environmental context, not primary feeding data. Smaller gauges placed below the main indicators apply the **visual hierarchy principle** — size encodes importance. These are secondary data points that support correlation analysis (done in the Analytics component) but provide ambient awareness in the monitoring view. Using °C is appropriate for the Sri Lankan context per the proposal's regional setting. |
| **Connection status dot + timestamp** | ESP32 online/offline, last sync time | The simplest possible semiotic code: green dot = connected, red dot = disconnected, gray dot = unknown. This follows the **minimum effective difference** principle (Tufte) — use the least amount of ink needed to communicate the message. The timestamp "Last sync: 3 sec ago" provides temporal precision without requiring chart interpretation. |

### 2.3 Color System & Semiotic Justification

The real-time monitoring view uses a **functional status palette** — every color communicates system state, not decoration:

| Color | Hex | Semiotic Meaning | Usage |
|-------|-----|------------------|-------|
| Teal | `#14B8A6` | Active / live / currently happening | Active gauge needles, "pet detected" icon, live data pulse |
| Emerald Green | `#10B981` | Within safe range / online / healthy | Gauge green zones, "Online" status dot, normal-range readings |
| Amber | `#F59E0B` | Approaching threshold / attention needed | Gauge amber zones (hopper <30%), "Stale Data" label, sensor drift warning |
| Rose Red | `#EF4444` | Outside safe range / offline / critical | Gauge red zones, "Offline" status dot, empty hopper, sensor failure |
| Slate Gray | `#64748B` | Inactive / no data / unknown | "No Pet" icon, unknown connection state, placeholder when no feeding event |
| White/Light | `#F8FAFC` | Background / ground | Dashboard background, card surfaces — ensures data is always the figure |

**Semiotic Analysis (4-step process from lecture material):**

1. **Identify Visual Signs:** Gauge needle positions, fill bar levels, status dots, icon states
2. **Interpret Meaning:** Green = safe, Amber = attention, Red = action needed — the traffic-light metaphor
3. **Cultural Context:** Traffic-light coding is universally understood in Sri Lanka and across South/Southeast Asian cultures. Temperature in °C (not °F) matches local convention. Teal as an "active/live" indicator draws from digital interface conventions (similar to messaging apps' "online" indicator).
4. **Evaluate User Interpretation:** Usability testing will verify that users correctly identify device online/offline status and sensor normal/abnormal ranges without textual explanation.

### 2.4 Gestalt Principles Applied

| Principle | Application | Design Decision |
|-----------|------------|-----------------|
| **Proximity** | Quick status cards grouped in a horizontal row at the top; environmental gauges grouped together below main indicators | Users perceive the top row as "overall status summary" and the sensor cluster as "detailed readings" — two perceptual groups with different levels of detail |
| **Similarity** | All gauges share the same circular form factor with identical green/amber/red zone styling | Consistent form signals consistent function: "every circle works the same way — look at the needle position and zone color" |
| **Figure-Ground** | Data values (gauge needles, fill levels, status dots) are the "figure" against a minimal white card "ground" | Light card backgrounds with subtle shadows (0 1px 3px rgba(0,0,0,0.1)) ensure the data layer visually sits above the structural layer |
| **Continuity** | Status cards are arranged in a continuous horizontal band that the eye scans left-to-right | Users naturally scan the status row as a single continuous information stream, mirroring left-to-right reading direction |
| **Closure** | The hopper fill indicator shows partial fill — users mentally "complete" the full container shape | The unfilled/empty portion of the hopper graphic implies "this is how much is missing" without requiring explicit "empty space" labeling |
| **Common Fate** | When data refreshes, all live indicators update simultaneously with a subtle pulse animation | Synchronized animation signals that all readings are from the same time moment — they "move together" confirming temporal consistency |

### 2.5 Responsive Design Strategy

| Breakpoint | Layout Approach | Rationale |
|-----------|-----------------|-----------|
| **Desktop (>1024px)** | Full command center: status cards (top row) → main gauges (2×2 grid: bowl weight, hopper, temp, humidity) → bottom row (pet presence, latest feeding, device status) — all visible without scrolling | The primary monitoring use case is desktop: owners at work or care providers at a workstation. Zero-scroll design maximizes monitoring efficiency. |
| **Tablet (768–1024px)** | Status cards (top, full width) → gauges rearranged (3×1 column) → pet presence + device status as bottom bar | Tablets are used by pet care service providers during care visits. Vertical stacking maintains gauge readability while fitting the narrower viewport. |
| **Mobile (<768px)** | Status cards as horizontally scrollable chips (most critical first: bowl weight, hopper) → latest feeding card (full width) → simplified device status card → gauges accessible via "View Sensors" expand | Mobile is for quick checks: "Is everything OK?" The answer must appear within 2 seconds of page load. Status chips + latest feeding card answer this. Full gauge detail is secondary and expandable. |

*Justification:* The proposal's stakeholder analysis identifies "owners who travel or work long hours" as a primary user — they check on mobile during commute or at work. The mobile layout prioritizes the fastest path to "everything is normal" confirmation, following the **satisficing behavior** model: users satisfice (accept "good enough" information) rather than optimize (reviewing all sensor data).

---

## 3. Key Interaction Patterns

### 3.1 Status Card Tap-to-Expand
```
Quick Status Card (e.g., "Bowl Weight: 87g — Normal")
    → Tap/Click
    → Card expands vertically in-place
        → Full gauge visualization
        → Exact reading with decimal precision (87.5g)
        → "Last updated: 3 sec ago"
        → Mini sparkline showing last 60 minutes
        → "Normal range: 0–120g for this meal"
    → Tap again or tap outside → collapses back
```

*Justification:* This progressive disclosure pattern follows **Hick's Law** — reducing visible options at the surface level (just the status summary) speeds decision-making. The expand interaction follows the proposal's "Click data point → Show meal-level details" scope requirement, adapted for real-time context.

### 3.2 Latest Feeding Status Interaction
```
Latest Feeding Card shows:
    "Last feeding: Today 7:32 AM | Consumed: 95g of 120g | Duration: 4m 12s"
    → Tap "View Details"
        → Camera snapshot (if available from ESP32-CAM)
        → PIR activity timeline during the feeding window
        → Bowl weight curve (dispensed → consumed → leftover)
        → Behavior label from ML: "Normal — Consistent with 7-day average"
```

*Justification:* This connects the monitoring view to the deeper analytics. The camera snapshot provides **visual confirmation** that the pet actually ate the food — directly addressing the proposal's pain point: "Manual feeding does not provide... confirmation that the pet actually ate the food."

### 3.3 Device Health Quick-Check
```
Device Status: "Online ● | Last sync: 3 sec ago"
    → Tap to expand:
        → ESP32 connection: ✅ Connected (uptime: 4d 12h)
        → Load Cell: ✅ Active (last reading: 87.5g)
        → Ultrasonic: ✅ Active (last reading: 67%)
        → PIR: ✅ Active (last trigger: 12 min ago)
        → DHT22: ✅ Active (24.5°C / 62%)
        → Camera: ✅ Ready
        → Wi-Fi Signal: Strong (-45 dBm)
```

### 3.4 Stale Data Handling
```
If any sensor data is >30 seconds old:
    → Gauge shows amber "Stale" overlay
    → Timestamp turns amber: "Last updated: 45 sec ago — checking..."
If ESP32 is offline (>5 minutes no sync):
    → All gauges gray out with "Offline" overlay
    → Device status turns red: "Offline since 2:34 PM"
    → Banner at top: "Device offline — please check Wi-Fi connection"
```

*Justification:* The proposal lists "Wi-Fi disconnection" as a key risk. Rather than showing potentially misleading stale data as if it were live, the interface explicitly degrades — graying out gauges and showing clear offline messaging. This follows the Nielsen heuristic of **Error Prevention** and **Visibility of System Status**.

---

## 4. User Research Focus (Individual Contribution)

Prasansa's individual user research should target:

1. **Interview questions specific to real-time monitoring:**
   - "When you think about your pet's feeding, how often do you want to check the current status — multiple times a day, once a day, or only when something feels wrong?"
   - "If you could see one thing instantly about your pet feeder, what would it be?"
   - "How important is it to you to know the feeder is connected and working right now?"
   - "Have you ever had a smart device fail while you were away? How did that make you feel?"
   - "Would you check the feeder status on your phone during work? How quickly would you want to get the answer?"

2. **Task simulation scenarios:**
   - "Glance at this screen and tell me: is the system working normally right now?" (measure time to answer)
   - "How much food is left in the hopper? Do you need to refill soon?"
   - "Is your pet near the bowl right now?"
   - "The device went offline — what happened and what should you do?"
   - "When was the last time your pet ate, and how much did it eat?"

3. **Persona focus:** Two personas:
   - **Quick-checker:** Working professional (28–40), checks on mobile 3–4 times daily, wants instant reassurance
   - **Pet care provider:** Service professional (25–45), uses tablet, needs to confirm feeding compliance for multiple clients

---

## 5. Usability Evaluation Plan (Individual)

| Metric | Target | Measurement Method |
|--------|--------|--------------------|
| Time to determine system status | <5 seconds | Stopwatch from page load to user verbalizing "everything is normal" or "something is wrong" |
| Task success: identify current bowl weight | ≥95% | Can user state the bowl weight within 1 interaction? |
| Task success: identify device offline | ≥90% | Can user identify the offline state and explain what it means? |
| Error rate | <5% | Misreading gauge status (e.g., confusing amber for green) |
| Trust score | >4 on 5-point Likert | "I trust that this display shows me accurate, current information" |
| Subjective satisfaction | SUS >75 | System Usability Scale |

### Heuristic Evaluation Checklist (Nielsen's 10)
- **Visibility of system status:** Every data point shows freshness timestamp; pulsing teal dot for active connection; stale/offline states clearly differentiated
- **Match between system and real world:** "Bowl Weight: 87 grams" not "load_cell_reading: 87.5"; hopper visualization mimics physical hopper shape; temperature in °C for Sri Lankan context
- **User control and freedom:** User can manually refresh data; can collapse/expand detail panels; can switch between compact and full gauge views
- **Consistency and standards:** Green/amber/red zones mean the same thing on every gauge; same card expand/collapse pattern throughout
- **Error prevention:** Stale data (>30 sec) shows explicit "Stale" warning rather than displaying potentially misleading readings as current
- **Recognition over recall:** Each gauge is labeled with sensor name AND current value AND status word — users never need to remember thresholds
- **Flexibility and efficiency:** Power users see all gauges expanded by default (desktop); casual users see compact cards (mobile)
- **Aesthetic and minimalist design:** Only 6 data points on the main view — no decorative elements; every visual element encodes information
- **Help users recognize, diagnose, recover from errors:** "Device offline — check Wi-Fi connection" not "Connection error code 502"
- **Help and documentation:** Tooltip on hopper gauge: "This shows how full the food storage container is. Refill when it reaches the amber zone (below 30%)."

---

## 6. Design Handoff Specifications

### Component Library Requirements
| Component | Props/Variants | States |
|-----------|---------------|--------|
| Quick Status Card | sensorType, currentValue, unit, status (normal/warning/critical), lastUpdated | Loading, Live, Stale, Offline, Expanded, Collapsed |
| Radial Gauge | currentValue, min, max, zones[], unit, label | Live, Stale (amber overlay), Offline (grayed), Loading |
| Hopper Fill Bar | currentLevel (0–100), refillEstimate (days) | Normal (>30%), Warning (10–30%), Critical (<10%), Loading |
| Pet Presence Indicator | isDetected (boolean), lastDetectedTime | Detected (teal paw), Not Detected (gray paw), Loading |
| Latest Feeding Card | feedingEvent (time, consumed, dispensed, duration, behavior_label) | Has Data, No Feeding Today, Loading |
| Environmental Mini-Gauge | type (temp/humidity), value, unit, normalRange | Normal, Warning, Loading |
| Device Status Panel | connectionStatus, sensors[], lastSync, wifiStrength | Online, Degraded, Offline, Loading, Expanded |
| Freshness Timestamp | lastUpdated (datetime), staleness threshold | Fresh (green text), Stale (amber), Offline (red) |

### Spacing & Typography
- **Grid system:** 8px base unit (all spacing multiples of 8)
- **Font:** Inter (primary), system-ui fallback
- **Status Card Value:** 28px / 700 weight (primary metric number)
- **Status Card Label:** 12px / 500 weight (sensor name)
- **Status Card Status:** 12px / 600 weight, colored by status (Normal / Warning / Critical)
- **Gauge Center Value:** 24px / 700 weight
- **Gauge Label:** 12px / 500 weight
- **Freshness Timestamp:** 11px / 400 weight, muted color
- **Latest Feeding Title:** 16px / 600 weight
- **Latest Feeding Body:** 14px / 400 weight

### Accessibility Requirements
- All gauges include text alternatives: `aria-label="Bowl weight: 87 grams, within normal range"`
- Color zones supplemented with pattern fills (diagonal lines for warning, crosshatch for critical) for color-blind users
- Pet presence icon includes text label ("Pet Detected" / "No Pet") alongside the visual icon
- Device status dot includes text label alongside color
- Live updating regions use `aria-live="polite"` (not "assertive" — monitoring is background, not urgent interruption)
- Keyboard navigation: Tab through status cards, Enter to expand, Escape to collapse
- Minimum contrast ratio 4.5:1 for all text (WCAG AA)

---

## 7. Deliverables Checklist

- [ ] Empathy map focused on real-time monitoring trust, "quick check" behavior, and device reliability concerns
- [ ] Persona card for quick-checker working professional + pet care service provider
- [ ] Problem statement and HMW questions for real-time monitoring UX
- [ ] User journey map: "Quick-checking feeder status during a work break on mobile"
- [ ] Low-fidelity wireframes (sketches for status card layout, gauge arrangement, mobile compact view)
- [ ] Information architecture diagram for real-time monitoring section
- [ ] High-fidelity Figma prototype (desktop + mobile)
- [ ] Usability test plan with 3–5 monitoring-specific task scenarios
- [ ] Heuristic evaluation report
- [ ] Before/after iteration comparisons (especially for stale/offline state handling)
- [ ] Screen-by-screen design handoff annotations
- [ ] Sensor gauge specification document (ranges, zones, thresholds per sensor type)
- [ ] Responsive behavior specification (desktop full view → mobile compact view)
