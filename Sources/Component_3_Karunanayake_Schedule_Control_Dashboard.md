# Component 3: Schedule & Control Dashboard

**Assigned To:** IT22577924 / Karunanayake K.P.A.W  
**Topic Area:** Smart IoT Pet Feeding Dashboard  
**Role:** Schedule & Control UI/UX Lead  
**Component Question:** *"What can the user change?"*

---

## 1. Component Overview

This component is the **interactive control and configuration interface** of the Smart IoT Pet Feeding Dashboard. While the other three components are primarily about *viewing data* (monitoring, analytics, recommendations), this component is about *taking action* — setting up feeding schedules, adjusting portion sizes, triggering manual feeds, and switching between operational modes.

This is the most **interaction-design-intensive** component. Every screen involves forms, buttons, confirmations, and state changes that directly affect the physical IoT device. A misconfigured schedule means a pet misses a meal. A wrong portion size means overfeeding or underfeeding. The UX stakes are uniquely high because user actions here have **real-world physical consequences** — the servo motor will dispense exactly what the user configures.

The assignment specifically evaluates "interactive controls and usable interaction design," making this a strong standalone component.

### Core Screens / Views

| Screen | Purpose |
|--------|---------|
| Feeding Schedule Manager | View and edit the daily feeding schedule (meal times for breakfast, lunch, dinner) |
| Portion Size Configuration | Set target grams per meal with visual portion preview |
| Feed Now Action | Manual feed trigger with portion selection and confirmation flow |
| Mode Switcher | Toggle between Automatic (schedule-based) and Manual (on-demand) feeding modes |
| Schedule Calendar View | Weekly calendar showing scheduled feeding times with edit capability |
| Save/Update Confirmation Flow | Confirmation dialogs, success feedback, and error handling for all control actions |
| Control History Log | Audit trail of all configuration changes (who changed what, when) |

---

## 2. UX Design Rationale & Justifications

### 2.1 Information Architecture Decisions

**Decision: Action-oriented layout — the most common action ("Feed Now") is the most prominent element.**

*Justification:* Usage data from existing smart feeder products shows that manual feeding is the single most frequent interaction — owners trigger it when arriving home late, when the pet seems hungry between scheduled meals, or when adjusting for a special day. Placing the "Feed Now" button as a large, centered call-to-action follows **Fitts's Law**: larger targets reduce movement time and error rate. This is critical on mobile where thumb-reach zones matter — the "Feed Now" button sits in the **thumb-friendly zone** (center-bottom of the screen), following the mobile ergonomic research by Hoober (2017). The proposal's scope confirms "Feed Now" as a required control.

**Decision: Schedule configuration uses a visual timeline rather than a form-based time picker.**

*Justification:* A visual timeline showing 24 hours with draggable meal markers is more intuitive than three separate time-picker inputs because it provides **spatial context** — the user can see the spacing between meals at a glance. If breakfast is at 7:00 AM and dinner is at 7:00 PM with no lunch, the visual gap in the middle of the day is immediately apparent. This applies the **directness principle** (Hutchins et al., 1985): the representation maps directly to the temporal reality. Form-based time pickers hide the inter-meal spacing, which is critical for pet health (meals should be roughly evenly spaced). The Gestalt **Principle of Continuity** guides the eye along the timeline, making the meal distribution pattern perceivable.

**Decision: Destructive actions (changing schedule, adjusting portions) require explicit confirmation; non-destructive actions (viewing schedule) do not.**

*Justification:* The proposal states that feeding is "attached with emotions (well-being of pet)." A user accidentally changing the portion from 120g to 12g would cause underfeeding. The confirmation pattern applies **Error Prevention** (Nielsen's 5th heuristic) — the most critical of Nielsen's heuristics for a control interface. Confirmation dialogs use a **two-step commit**: (1) review the change in a summary ("Change breakfast from 7:00 AM to 7:30 AM?") and (2) confirm with a labeled action button ("Yes, Update Schedule") rather than a generic "OK." The summary step exploits the **generation effect** in cognitive psychology — showing the user the consequence of their action improves error detection.

### 2.2 Visualization Selection Rationale

| Visualization | Data Mapped | Why This Chart Type |
|--------------|-------------|---------------------|
| **Visual timeline (horizontal bar with markers)** | Daily feeding schedule (3 meal times across 24 hours) | The timeline provides a **spatial-temporal mapping** that form inputs cannot: users see the entire day at once, perceive meal spacing, and drag to adjust. This follows Tufte's principle of **small multiples** — the three meals are encoded as three markers on a shared timeline, enabling comparison. Research by Aigner et al. (2011) on time visualization confirms that linear timelines outperform numeric inputs for scheduling tasks. |
| **Circular portion indicator** | Target portion size (grams) with visual fill | A circular indicator showing "120g out of 200g max" uses the Gestalt **Principle of Closure** — the partial fill implies both the current setting and the remaining capacity. This is more emotionally resonant than a text input "120" because it provides **proportional context** — 120g looks different when max is 150g vs. 300g. The proposal's database includes `target_grams` per feeding event, confirming this data exists. |
| **Toggle switch** | Auto/Manual mode selection | Toggle switches are the established UI convention for binary state switching. They use **skeuomorphic semiotic coding** — the physical toggle metaphor is universally understood. The visual state (left/gray = manual, right/green = automatic) provides immediate feedback of the current mode without reading labels, exploiting **pre-attentive color pop-out**. |
| **Stepper control (+/−)** | Portion size adjustment (grams) | Stepper controls with +/− buttons provide **precision with minimal cognitive load**. Each tap adjusts by 5g increments (matching common pet food scoop sizes). Long-press accelerates the change rate. This is preferable to a free-text input which allows arbitrary values and requires validation, or a slider which lacks precision for gram-level control. |
| **Confirmation dialog with diff view** | Before/after summary of configuration changes | The diff view ("Breakfast: 7:00 AM → 7:30 AM") uses the **red/green convention** for deletions/additions, borrowed from code diff interfaces. This provides explicit visual evidence of what will change, reducing the likelihood of accidental misconfiguration. |
| **Calendar week view** | Schedule overview across 7 days | The calendar grid uses the Gestalt **Principle of Proximity** — meals on the same day are grouped in a column, meals at the same time are aligned in a row. This dual alignment reveals both daily patterns and weekly consistency. |

### 2.3 Color System & Semiotic Justification

The schedule and control view uses an **action-oriented palette** — colors signal interactivity and state:

| Color | Hex | Semiotic Meaning | Usage |
|-------|-----|------------------|-------|
| Indigo | `#6366F1` | Primary action / interactive element | "Feed Now" button, schedule save button, active toggle state background |
| Emerald Green | `#10B981` | Success / confirmed / automatic mode active | Confirmation toast, "Schedule Updated" feedback, auto-mode toggle right-state |
| Amber | `#F59E0B` | Warning / review needed | Confirmation dialog border, "Are you sure?" prompt, unsaved changes indicator |
| Rose Red | `#EF4444` | Destructive / cancel / error | Delete schedule button, error messages, validation failures |
| Cool Gray | `#6B7280` | Disabled / inactive / secondary | Manual-mode toggle left-state, disabled "Feed Now" during active feeding, secondary buttons |
| Slate | `#334155` | Text / labels / form elements | Input labels, schedule text, timeline hour markers |

**Semiotic justification for the "Feed Now" button:**
The "Feed Now" button uses indigo background with white text and is the **largest interactive element** on the page. Indigo is chosen over green (which implies "everything is fine") or red (which implies "danger") because feeding is neither a safety-state confirmation nor an emergency — it is a **deliberate action**. Indigo connotes authority and intention in Western and South Asian color semiotics. The button includes a subtle pulse animation on load to draw attention through the **Common Fate** principle — movement against a static background creates salience.

### 2.4 Gestalt Principles Applied

| Principle | Application | Design Decision |
|-----------|------------|-----------------|
| **Proximity** | "Feed Now" button grouped with portion selector and confirmation label in a central action cluster | Users perceive "select portion + trigger feed + confirm" as a single task unit |
| **Similarity** | All editable fields share the same border style (1px solid #E2E8F0) and focus style (2px solid indigo) | Users recognize editable elements instantly by their visual treatment |
| **Continuity** | Timeline is a continuous horizontal bar with meal markers as breaks | The eye follows the timeline left-to-right, perceiving the meal spacing as part of a single temporal flow |
| **Figure-Ground** | Active controls (buttons, toggles, inputs) are high-contrast "figures" against a low-contrast card "ground" | Actionable elements stand out from their container backgrounds; users never mistake a label for a button |
| **Closure** | Portion indicator ring at 60% fill — users perceive the incomplete circle and understand "this is 60% of maximum" | The missing portion implies capacity, not absence |
| **Common Fate** | When "Feed Now" is pressed, the button, portion indicator, and confirmation text all animate together | Synchronized animation confirms that the action was received and is being processed — a single "system response" unit |

### 2.5 Error Prevention & Recovery Design

Because this component controls a physical device, error prevention is the highest UX priority:

| Error Type | Prevention Strategy | Recovery Strategy |
|-----------|--------------------|--------------------|
| **Wrong portion size** | Stepper control with 5g increments (prevents typos); visual indicator shows size relative to daily target | Confirmation dialog shows "Dispense 120g for breakfast?" before executing; "Cancel" available for 5 seconds after triggering |
| **Wrong meal time** | Timeline drag with snap-to-15-minute increments; clock display updates live during drag | "Undo" button appears for 10 seconds after schedule save; full change history in Control Log |
| **Accidental mode switch** | Toggle requires tap + hold (300ms) rather than single tap to prevent accidental switches | Confirmation: "Switch to Manual Mode? Scheduled feedings will be paused." with explicit "Yes, Switch" / "Cancel" |
| **Double-tap Feed Now** | Button enters "feeding in progress" state immediately, disabling further taps; shows progress indicator | If dispense fails (servo error), button re-enables with "Feeding failed — try again" message |
| **Unsaved changes** | "Unsaved changes" indicator appears when any field is modified; browser beforeunload confirmation if navigating away | "Save" and "Discard" buttons appear when changes are detected; changes are auto-saved as drafts locally |

*Justification:* The proposal's risk section lists "Sensor malfunction → calibration checks and validation logic" and "Food blockage → automatic shaking mechanism." These risks confirm that the physical system can fail, making the UI's error prevention layer critical for user trust and pet safety.

### 2.6 Responsive Design Strategy

| Breakpoint | Layout Approach | Rationale |
|-----------|-----------------|-----------|
| **Desktop (>1024px)** | Left column: Schedule timeline + calendar → Right column: Feed Now action cluster + portion config + mode toggle | Two-column layout separates "schedule management" (left, more complex) from "quick actions" (right, used more frequently) |
| **Tablet (768–1024px)** | Feed Now cluster (top, full width) → Schedule timeline (full width) → Portion + Mode (side-by-side) | On tablet, the most frequent action (Feed Now) moves to the top for immediate access |
| **Mobile (<768px)** | Feed Now button (large, centered, always visible in thumb zone) → Collapsible schedule section → Portion + Mode stacked vertically | Mobile prioritizes the single most common action: "Feed Now." Schedule editing is a less frequent task on mobile and is placed behind a collapsible section to reduce visual complexity. The "Feed Now" button stays within the **thumb zone** (bottom-center of the screen). |

*Justification:* Mobile usage of the control interface is primarily for manual feeding ("I'm home late, feed the pet now") rather than schedule configuration (which is more comfortable on desktop/tablet). The responsive strategy adapts not just the layout but the **task priority** — mobile leads with the quick action, desktop leads with the full configuration.

---

## 3. Key Interaction Patterns

### 3.1 Feed Now Flow
```
User taps "Feed Now" button
    → Portion selector appears (default: scheduled portion for next meal)
        → Stepper: 80g  [−]  [+]  120g  (preset options: 80g, 100g, 120g, custom)
        → Visual indicator shows portion relative to daily target
    → User selects 100g and taps "Dispense"
    → Confirmation: "Dispense 100g now?"  [Cancel]  [Yes, Feed Now]
    → User confirms
    → Button enters "Dispensing..." state (progress animation)
    → Success: "100g dispensed at 6:45 PM ✓" toast appears
    → Latest Feeding Card (in Monitoring component) updates
```

*Justification:* The three-step flow (Select → Confirm → Execute) prevents accidental feeding while keeping the interaction under 10 seconds for the common case. The confirmation step is mandatory because dispensing food is irreversible — you cannot "un-feed" a pet.

### 3.2 Schedule Edit Flow
```
User navigates to Schedule Manager
    → Sees visual timeline: Breakfast (7:00 AM) — Lunch (12:00 PM) — Dinner (6:00 PM)
    → Drags the Lunch marker from 12:00 PM to 12:30 PM
        → Timeline updates in real-time; time label follows the marker
        → Snap to nearest 15 minutes (12:15, 12:30, 12:45)
    → "Unsaved changes" indicator appears
    → User taps "Save Schedule"
    → Confirmation dialog: "Update lunch from 12:00 PM → 12:30 PM?"
    → User confirms
    → Success toast: "Schedule updated ✓"
    → Calendar view updates to reflect new time
```

### 3.3 Mode Switch Flow
```
User sees toggle: [Manual ○ ──── ● Automatic]
    → User taps and holds the toggle (300ms hold required)
    → Confirmation: "Switch to Manual Mode? All scheduled feedings will be paused until you switch back."
        → [Cancel]  [Yes, Switch to Manual]
    → User confirms
    → Toggle slides to Manual state
    → Schedule timeline grays out with "Paused — Manual Mode Active" overlay
    → "Feed Now" button becomes the primary action (enlarged on mobile)
```

### 3.4 Portion Configuration Flow
```
User navigates to Portion Settings
    → Sees per-meal portion cards:
        → Breakfast: 120g  [Edit]
        → Lunch: 100g  [Edit]
        → Dinner: 120g  [Edit]
    → Taps "Edit" on Breakfast
    → Stepper appears: 120g  [−5g]  [+5g]
        → Visual ring updates as value changes
        → Contextual hint: "Recommended for a 25kg Labrador: 100–130g per meal"
    → User adjusts to 110g
    → Taps "Save"
    → Confirmation: "Change breakfast portion from 120g → 110g?"
    → Confirms → Success toast
```

---

## 4. User Research Focus (Individual Contribution)

Karunanayake's individual user research should target:

1. **Interview questions specific to schedule and control:**
   - "How do you currently set your pet's feeding schedule? What would make it easier?"
   - "Have you ever accidentally fed your pet twice or missed a feeding? What happened?"
   - "If you could adjust your pet's portion size from your phone, how often would you use that?"
   - "How comfortable are you with smart home controls? Have you ever misconfigured something?"
   - "When feeding manually, how do you decide how much to give?"

2. **Task simulation scenarios:**
   - "Set up a feeding schedule: breakfast at 7:30 AM, lunch at 12:00 PM, dinner at 6:30 PM."
   - "Your pet seems hungry — trigger a manual feed of 80g right now."
   - "Change the lunch portion from 100g to 90g."
   - "Switch the feeder from automatic to manual mode."
   - "You realize you set the wrong dinner time — find and undo your last schedule change."

3. **Persona focus:** Two personas:
   - **Routine-setter:** Organized professional (30–50), sets schedule once and rarely changes it, needs confidence that the schedule is reliable
   - **Flexible feeder:** Active pet owner (25–40), frequently adjusts portions and triggers manual feeds, values speed and convenience

---

## 5. Usability Evaluation Plan (Individual)

| Metric | Target | Measurement Method |
|--------|--------|--------------------|
| Task success: set a 3-meal schedule | ≥90% | Can user set breakfast, lunch, dinner times without error? |
| Task success: trigger Feed Now | ≥95% | Can user select a portion and dispense within 3 interactions? |
| Time to trigger Feed Now | <10 seconds | Stopwatch from button tap to confirmation |
| Error rate on schedule changes | <3% | Wrong time set, wrong portion, accidental mode switch |
| Confirmation dialog comprehension | ≥95% | Can user correctly describe what will happen before confirming? |
| Recovery success | ≥85% | Can user undo an incorrect schedule change? |
| Subjective satisfaction | SUS >75 | System Usability Scale |

### Heuristic Evaluation Checklist (Nielsen's 10)
- **Visibility of system status:** "Dispensing..." progress state on Feed Now; "Unsaved changes" indicator; current mode (Auto/Manual) always visible
- **Match between system and real world:** "7:30 AM" not "07:30:00"; "120 grams" not "120g"; meal names not enum values; visual timeline mirrors a clock/day mental model
- **User control and freedom:** Undo last schedule change (10-second window); Cancel button on every confirmation; "Discard Changes" option
- **Consistency and standards:** Confirmation dialog always follows the same pattern; stepper controls work identically for all portion fields
- **Error prevention:** Tap-and-hold for mode switch; snap-to-15-minute on timeline drag; confirmation for all destructive actions; stepper prevents out-of-range values (min 10g, max 300g)
- **Recognition over recall:** Current schedule is always visible (not hidden behind "View Schedule"); current mode shown as labeled toggle state
- **Flexibility and efficiency:** Quick-select preset portions (80g/100g/120g) alongside custom stepper; recently used portion as default in Feed Now
- **Aesthetic and minimalist design:** Feed Now screen shows only three elements: portion selector, action button, last feeding info. No unnecessary decorative elements.
- **Help users recognize, diagnose, recover from errors:** "Feeding failed — servo may be blocked. Check device." not "Error 503"; "Schedule update failed — internet connection lost. Changes saved locally and will sync when connected."
- **Help and documentation:** Tooltip on portion: "This is how much food will be dispensed. Your vet recommends 100–130g per meal for Max based on weight and breed."

---

## 6. Design Handoff Specifications

### Component Library Requirements
| Component | Props/Variants | States |
|-----------|---------------|--------|
| Feed Now Button | defaultPortion, isEnabled | Ready, Portion Selection, Confirming, Dispensing, Success, Failed |
| Portion Stepper | currentValue, min, max, step, unit, recommendedRange | Default, Editing, Error (out of range), Disabled |
| Portion Ring Indicator | currentPortion, maxPortion, recommendedRange | Filled, Partially Filled, Oversize Warning |
| Schedule Timeline | meals[] (time, name, portion), is24h, isEditable | Display, Edit Mode, Dragging, Unsaved Changes |
| Mode Toggle | currentMode (auto/manual), requireHold (boolean) | Auto Active, Manual Active, Switching, Confirming |
| Confirmation Dialog | title, changeSummary, confirmLabel, cancelLabel, severity | Open, Confirmed, Cancelled |
| Success Toast | message, undoAction (optional), duration | Appearing, Visible, Dismissing |
| Schedule Calendar | weekSchedule[7], isEditable | View Only, Edit Mode, Loading |
| Control History Row | changeType, previousValue, newValue, timestamp, user | Collapsed, Expanded |

### Spacing & Typography
- **Grid system:** 8px base unit
- **Font:** Inter (primary), system-ui fallback
- **Feed Now Button Text:** 18px / 700 weight, white on indigo
- **Feed Now Button Size:** Minimum 56px height (touch-friendly), 200px width
- **Portion Value:** 32px / 700 weight (center of stepper)
- **Portion Unit:** 14px / 400 weight, gray
- **Schedule Time Label:** 16px / 600 weight
- **Timeline Hour Markers:** 11px / 400 weight, gray
- **Confirmation Title:** 18px / 600 weight
- **Confirmation Body:** 14px / 400 weight
- **Confirmation Button:** 16px / 600 weight
- **Toast Message:** 14px / 500 weight, white on emerald (success) or rose (error)

### Accessibility Requirements
- "Feed Now" button has `aria-label="Dispense food now"` and is keyboard-accessible (Enter to activate)
- Mode toggle is keyboard-accessible (Space to toggle) with `aria-live="polite"` announcement of mode change
- Schedule timeline has keyboard alternative: Tab to meal → Arrow keys to adjust time → Enter to confirm
- Portion stepper is keyboard-accessible: Arrow Up/Down to increment/decrement
- Confirmation dialogs trap focus (cannot Tab outside the dialog while open) and dismiss with Escape
- All form controls have visible labels (not placeholder-only)
- Error messages use `aria-live="assertive"` for screen reader announcement
- Minimum touch target size: 44×44px for all interactive elements (WCAG 2.1 AAA)
- Color is supplemented with text labels (toggle shows "Auto"/"Manual" text alongside color state)

---

## 7. Deliverables Checklist

- [ ] Empathy map focused on feeding control needs, error anxiety, and scheduling preferences
- [ ] Persona card for routine-setter professional + flexible feeder active owner
- [ ] Problem statement and HMW questions for schedule and control UX
- [ ] User journey map: "Setting up a feeding schedule for the first time and triggering a manual feed"
- [ ] Low-fidelity wireframes (sketches for Feed Now flow, timeline schedule, mode toggle, portion stepper)
- [ ] Information architecture diagram for control section (action flows and state transitions)
- [ ] High-fidelity Figma prototype (desktop + mobile) with interactive Feed Now flow
- [ ] Usability test plan with 3–5 control-specific task scenarios
- [ ] Heuristic evaluation report
- [ ] Before/after iteration comparisons (especially for confirmation flow and error prevention)
- [ ] Screen-by-screen design handoff annotations
- [ ] Interaction state machine document (all button states, toggle states, confirmation states)
- [ ] Error handling specification (every failure scenario and its UI response)
