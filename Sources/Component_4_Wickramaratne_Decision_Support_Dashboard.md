# Component 4: Intelligent Decision Support Dashboard

**Assigned To:** IT22891204 / Wickramaratne A.J.S de Z  
**Topic Area:** Smart IoT Pet Feeding Dashboard  
**Role:** ML Analytics & Backend Lead + Intelligent Decision Support UI/UX Lead  
**Component Question:** *"What does the system recommend?"*

---

## 1. Component Overview

This component is the **ML-driven intelligence and guidance interface** of the Smart IoT Pet Feeding Dashboard. While Member 2 (Analytics) shows *what* happened and Member 1 (Monitoring) shows *what is happening*, this component answers the higher-order question: **given what the data says, what should the user do next?**

This is the most **cognitively demanding** component to design because it must translate opaque ML outputs (classification labels, confidence scores, anomaly flags) into language and visuals that non-technical pet owners trust and act on. The assignment emphasizes "supporting data-driven decision-making" — this component is where that support materializes as concrete, actionable guidance.

Wickramaratne's dual role as ML backend developer and decision-support UI designer creates a unique advantage: the same person who builds the model also designs how its outputs are communicated, ensuring no information is lost in translation.

### Core Screens / Views

| Screen | Purpose |
|--------|---------|
| ML Classification Result Display | Shows the current behavior classification label (Normal / Reduced Appetite / Overeating / Irregular Pattern) with confidence score |
| Confidence & Explanation Panel | Visual explanation of why the model produced this classification — which features contributed most |
| Recommendation Cards | Actionable, natural-language suggestion cards (e.g., "Consider reducing dinner portion by 10g") |
| Anomaly Alert & Explanation | When anomalies are detected, explains what triggered the flag and what it means in plain language |
| Action Suggestion Panel | Specific next-step suggestions with priority ordering (monitor / adjust / consult vet) |
| Warning & Reason Messages | Contextual warnings with clear causation ("Consumption dropped 25% — possibly due to 32°C heat") |
| Intelligent Insight Summary | Top-of-page executive summary combining classification, anomalies, and recommendations into one narrative |

---

## 2. UX Design Rationale & Justifications

### 2.1 Information Architecture Decisions

**Decision: Narrative-first layout — the Intelligent Insight Summary leads the page, followed by supporting evidence.**

*Justification:* The proposal states that users prefer "guided decisions instead of just presenting data (e.g., 'Reduce portion by 10g' vs showing a complex statistical table)." The Insight Summary follows the **inverted pyramid** structure from journalism: the conclusion (recommendation) comes first, followed by supporting evidence (classification, confidence, contributing factors). This respects the user's cognitive workflow — they want to know *what to do* before *why*. Placing the summary at the top exploits the **primacy effect**: information encountered first is retained longest and weighted most heavily in decision-making.

**Decision: Confidence scores displayed as visual meters, not raw percentages.**

*Justification:* A raw percentage ("72% confidence") requires the user to interpret what 72% means — Is that high? Low? Should I trust this? A visual meter with labeled zones (Low / Moderate / High) provides interpretive context. This applies the **semiotic principle of anchorage** — the zone label anchors the meaning of the numeric value. The proposal's problem statement notes that "87% of users lack the technical expertise to interpret raw data," making this contextual framing essential. The meter uses the traffic-light color progression (red = low confidence → amber = moderate → green = high), leveraging the culturally universal semiotic code.

**Decision: Recommendation cards use natural language with specific numbers, not generic advice.**

*Justification:* "Consider reducing dinner portion by 10g based on the last 7 days of leftover data" is actionable. "Your pet may be eating too much" is not. Specific, quantified recommendations reduce the **gulf of execution** (Norman, 1988) — the distance between the user's understanding of the recommendation and the action needed to implement it. The proposal's decision-support scenarios include concrete examples like "Reduce portion by 10g," confirming this specificity is expected. Each recommendation card includes: (1) the suggestion, (2) the data-driven reason, and (3) the action button (e.g., "Apply this change" → navigates to Schedule & Control component).

**Decision: Separate "current insights" from "historical insights" — the page shows today's assessment by default, with a "View History" option for past recommendations.**

*Justification:* Mixing current and past recommendations creates decision confusion — users cannot distinguish whether a recommendation is current (act on it now) or historical (already addressed). This applies the Gestalt **Principle of Figure-Ground**: current insights are the "figure" (foreground, full opacity, actionable), while past insights are the "ground" (accessible but not competing for attention). The proposal's "Early Health Issue Detection" scenario describes a progressive alert escalation — current vs. historical separation supports this temporal flow.

### 2.2 Visualization Selection Rationale

| Visualization | Data Mapped | Why This Chart Type |
|--------------|-------------|---------------------|
| **Classification badge with label** | ML behavior classification (Normal / Reduced Appetite / Overeating / Irregular Pattern) | A large, color-coded badge serves as a **semiotic anchor** — the label is the model's conclusion in one or two words. Color coding (green = normal, amber = reduced/overeating, red = irregular) uses the traffic-light metaphor. The badge is deliberately simple because the classification label is the single most important output of the entire ML pipeline — it deserves maximum visual weight with minimum visual noise. |
| **Horizontal confidence meter** | ML classification confidence (0–100%) | A horizontal bar with labeled zones (Low <50%, Moderate 50–75%, High >75%) provides both the **numeric precision** of a percentage and the **interpretive context** of a zone label. The bar uses a gradient fill (red → amber → green) that maps directly to trustworthiness — high confidence = green = "you can trust this." This is more effective than a number alone because it leverages **pre-attentive spatial encoding** — the bar length communicates the value faster than reading digits. |
| **Feature contribution bar chart** | Top 3–5 sensor features that contributed most to the classification | Horizontal bars sorted by contribution magnitude (highest first) show which sensors drove the ML decision. This is a simplified **SHAP-style explanation** — it answers "why did the model say this?" Each bar is labeled with a plain-English description: "Bowl weight (↓15% vs. baseline)" instead of "feature_bowl_weight_7d_avg: -0.23." This transparency builds trust — the proposal's vet stakeholder needs to understand the basis for clinical decisions. |
| **Recommendation card** | Actionable suggestions (text + reason + action button) | Cards use the Gestalt **Principle of Proximity** to group a recommendation with its justification and action. Each card has a colored left border (green = optimization, amber = monitoring, red = action needed) providing **pre-attentive severity classification**. The card format is chosen over a list because cards support richer content (icons, buttons, contextual data) and are more touch-friendly on mobile. |
| **Warning message banner** | Anomaly explanation with causation chain | A banner with warning icon + natural language message appears only when anomalies are detected. The banner uses amber background (not red — to avoid panic per the proposal's explicit requirement) with a clear causation chain: "What happened → Why it might have happened → What to do." This follows the **warning design pattern** from aviation displays: state the fact, state the probable cause, state the recommended action. |
| **Trend arrow with context** | Direction of health/behavior change (improving ↑ / stable → / declining ↓) | A simple directional arrow with color (green ↑, gray →, red ↓) provides **at-a-glance trend assessment** without requiring chart interpretation. This is a distillation of the Analytics component's trend charts into a single glyph — appropriate for the Decision Support context where users need conclusions, not analysis. |

### 2.3 Color System & Semiotic Justification

The decision support view uses a **trust-building palette** — colors signal confidence, urgency, and action type:

| Color | Hex | Semiotic Meaning | Usage |
|-------|-----|------------------|-------|
| Emerald Green | `#10B981` | Normal / positive / trustworthy / high confidence | "Normal" classification badge, high-confidence meter zone, optimization recommendation border, improving trend arrow |
| Amber | `#F59E0B` | Attention needed / moderate confidence / monitoring | "Reduced Appetite" or "Overeating" badge, moderate-confidence zone, monitoring recommendation border, warning banner background |
| Rose Red | `#EF4444` | Critical / low confidence / action required | "Irregular Pattern" badge, low-confidence zone, action-needed recommendation border, declining trend arrow |
| Indigo | `#6366F1` | System intelligence / ML-generated / explanatory | Feature contribution bars, "Powered by ML" indicator, insight summary accent, action buttons on recommendation cards |
| Warm Gray | `#78716C` | Supporting text / secondary context / historical | Recommendation reason text, timestamp, "Last assessed: 5 min ago," historical insight cards (faded) |
| Light Blue | `#DBEAFE` | Explanation / educational / helpful context | "Why this classification?" expandable panel background, tooltip backgrounds for ML terminology |

**Semiotic justification for using indigo as the "intelligence" color:**
Indigo is chosen to represent ML-generated content because it connotes **depth, expertise, and authority** in color psychology — appropriate for a system providing expert-level analysis. It is distinct from the traffic-light colors (green/amber/red) which encode status. This separation prevents semiotic confusion: users learn that "indigo means the system is telling me something" while "green/amber/red means this is the status." The proposal's dashboard concept already uses indigo for informational/system elements, maintaining cross-component consistency.

### 2.4 Gestalt Principles Applied

| Principle | Application | Design Decision |
|-----------|------------|-----------------|
| **Proximity** | Each recommendation card groups: suggestion text + reason + action button + timestamp | Users perceive each card as a single decision unit — "one recommendation, complete with context and action" |
| **Similarity** | All recommendation cards share the same structure: colored left border + icon + title + body + action | Consistent card structure means users learn the format once and can rapidly scan multiple recommendations |
| **Continuity** | The confidence meter is a continuous horizontal bar with a gradient fill | The eye follows the bar length from left to right, intuitively reading "more length = more confidence" |
| **Figure-Ground** | Current insights at full opacity and normal size; historical insights at 60% opacity and smaller | Current actionable recommendations visually dominate; past recommendations are accessible but recede |
| **Closure** | Classification badge is a rounded rectangle "pill" shape — the enclosed form signals a complete, definitive label | The contained shape implies finality: "this is the classification, not a work-in-progress" |
| **Common Fate** | When the ML model refreshes, the classification badge, confidence meter, and recommendation cards all update simultaneously with a subtle animation | Synchronized update signals that all elements are derived from the same model assessment — they are a coherent unit |

### 2.5 Trust & Transparency Design — A Critical UX Constraint

The proposal's problem statement notes owner anxiety and the emotional attachment to pet feeding. ML-generated recommendations carry a unique trust burden: users must believe the system's suggestions are reliable without understanding the underlying algorithms. The design addresses this through:

1. **Confidence visibility:** Every classification and recommendation shows its confidence level. Users are never given an unqualified assertion — "Normal (87% confidence)" is more trustworthy than just "Normal" because it acknowledges uncertainty.

2. **Explanation on demand:** A "Why?" link on every classification opens the feature contribution chart. This follows the **explainable AI** principle — users who want to verify the system's reasoning can do so without being forced to see technical details by default.

3. **Soft language for uncertain results:** When confidence is below 60%, recommendations use hedging language: "This *may* indicate reduced appetite" rather than "Your pet has reduced appetite." Linguistic hedging calibrates user expectations to the model's uncertainty.

4. **Historical accuracy indicator:** A small "Past accuracy: 89%" label shows how often the model's classifications were subsequently confirmed by user feedback — building trust through track record.

5. **"Disagree" action:** Each recommendation includes a "This doesn't seem right" button that captures user feedback and adjusts the model's threshold — giving users **perceived control** over the system, which research shows significantly increases trust in automated systems (Parasuraman & Riley, 1997).

### 2.6 Responsive Design Strategy

| Breakpoint | Layout Approach | Rationale |
|-----------|-----------------|-----------|
| **Desktop (>1024px)** | Insight summary (top, full width) → Classification badge + confidence meter (left column, 40%) + Recommendation cards (right column, 60%) → Feature explanation (expandable, bottom) | Desktop users (likely reviewing at home or vet office) get the full intelligence picture: summary, classification detail, and actionable recommendations visible simultaneously |
| **Tablet (768–1024px)** | Insight summary (top, full width) → Classification + confidence (full width) → Recommendation cards (2-column grid) → Feature explanation (expandable) | Tablet maintains all information but stacks classification above recommendations |
| **Mobile (<768px)** | Insight summary card (top, centered, large) → Classification badge (centered) → Recommendation cards (stacked, full width) → Confidence + explanation accessible via "View Details" expand | Mobile prioritizes the narrative: "Here's what's happening and what to do." Technical details (confidence meter, feature contributions) are one tap away but don't clutter the primary view. The insight summary card is the hero element — answering the user's question in 2 seconds. |

*Justification:* The proposal's "Vacation Mode" scenario describes owners checking remotely while traveling — likely on mobile. On mobile, they need the recommendation ("everything is fine" or "call the vet") instantly, not the ML details behind it.

---

## 3. Key Interaction Patterns

### 3.1 Insight Summary Interaction
```
Page loads → Insight Summary card appears at top:
    "Max's feeding behavior is Normal (87% confidence).
     Breakfast and dinner are consistent. Lunch leftovers increased slightly
     this week. No action needed — consider monitoring lunch portions."

    → "View Details" link → scrolls to classification detail + recommendations
    → "View History" link → opens panel showing past 7 days of daily assessments
```

*Justification:* The summary is the **executive briefing** — it answers the user's question in one paragraph without requiring any interaction. This is particularly important for the "Quick-checker" persona who opens the app during a work break.

### 3.2 Classification Drill-Down
```
Classification Badge: "Normal" (green, 87% confidence)
    → Tap badge or "Why this classification?" link
    → Expandable panel opens:
        → Confidence Meter: [████████░░] 87% — High Confidence
        → Top Contributing Factors:
            1. ████████ Eating consistency (stable meal times)
            2. ██████   Portion consumption (within 10% of target)
            3. █████    Activity pattern (regular PIR triggers)
            4. ████     Weight trend (stable bowl weight pattern)
        → "Last 7 assessments: Normal (5), Reduced Appetite (1), Normal (1)"
        → "Model accuracy: 89% based on your feedback"
```

### 3.3 Recommendation Card Interaction
```
Recommendation Card:
    [Green border] "Optimize lunch portions"
    "Max left 15g at lunch 4 of the last 7 days.
     Consider reducing lunch portion from 120g to 105g."
    
    [Apply This Change →]  [Dismiss]  [This doesn't seem right]

    → "Apply This Change" → navigates to Schedule & Control component
       with pre-filled portion adjustment (120g → 105g for lunch)
    → "Dismiss" → card fades with "Dismissed" label, archived to history
    → "This doesn't seem right" → feedback captured; card shows
       "Thanks — we'll adjust future recommendations based on your feedback"
```

*Justification:* The "Apply This Change" action creates a **direct bridge** between the Decision Support component and the Schedule & Control component (Member 3). This cross-component navigation with pre-filled data eliminates the manual re-entry burden — the user doesn't need to remember "105g for lunch" and type it into the portion stepper.

### 3.4 Anomaly Warning Flow
```
Anomaly detected by ML model:
    → Warning banner appears at top of Decision Support page:
        [⚠ Amber banner]
        "Consumption Drop Detected"
        "Max ate 25% less than the 7-day average over the past 2 days.
         This may be due to the recent temperature increase (28°C → 32°C).
         Similar patterns occurred 3 times in the past 60 days and resolved naturally."
        
        Suggested Action: "Monitor for 2 more days. If consumption stays low, consult your vet."
        
        [Mark as Reviewed]  [Set Reminder for 2 Days]  [Export for Vet]

    → "Export for Vet" → generates a PDF summary of the anomaly with:
        → Pet profile, anomaly description, sensor data context
        → 7-day consumption chart, environmental data
        → ML classification history and confidence scores
```

*Justification:* The proposal explicitly states: "Dashboard must clearly present data without causing unnecessary panics from normal variations." The warning design uses amber (not red), provides historical context ("happened 3 times before, resolved naturally"), and suggests a calm action ("monitor for 2 more days") rather than an alarming directive. This is the **de-escalation design pattern**: acknowledge the finding, provide context, suggest proportionate action.

---

## 4. User Research Focus (Individual Contribution)

Wickramaratne's individual user research should target:

1. **Interview questions specific to ML recommendations and decision support:**
   - "If a smart system told you to change your pet's feeding, would you trust it? What would make you trust it more?"
   - "Would you rather get a specific suggestion ('reduce by 10g') or a general alert ('your pet may be eating too much')?"
   - "How important is it to you to understand *why* the system is making a recommendation?"
   - "If the system says 'Normal' but your gut says something is off — what would you do?"
   - "Have you ever received a health alert from a device (smartwatch, blood pressure monitor) that turned out to be wrong? How did that affect your trust?"

2. **Task simulation scenarios:**
   - "The system classified your pet's behavior as 'Reduced Appetite' — what does this mean and what would you do?"
   - "Find out why the system flagged a consumption drop and what action it recommends."
   - "Apply the system's recommendation to adjust your pet's lunch portion."
   - "The system says 'Normal' with 55% confidence — do you trust this? Why or why not?"
   - "Export the anomaly alert as a report for your vet."

3. **Persona focus:** Two personas:
   - **Trust-seeking owner:** Primary pet owner (35–55, moderate tech literacy, has a vet, wants to understand recommendations before acting)
   - **Veterinary professional:** Clinician (30–55, high technical literacy, needs structured data and model transparency for clinical decisions)

---

## 5. Usability Evaluation Plan (Individual)

| Metric | Target | Measurement Method |
|--------|--------|--------------------|
| Classification comprehension | ≥90% | Can user correctly explain what the classification label means? |
| Confidence interpretation | ≥85% | Can user correctly identify whether confidence is high, moderate, or low? |
| Recommendation actionability | ≥85% | Can user describe the specific action recommended by the card? |
| Trust score (normal result) | >4 on 5-point Likert | "I trust the system's assessment of my pet's feeding behavior" |
| Trust score (anomaly result) | >3.5 on 5-point Likert | "The alert was clear and did not make me unnecessarily worried" |
| Time to understand insight summary | <10 seconds | Stopwatch from page load to user correctly paraphrasing the summary |
| Subjective satisfaction | SUS >75 | System Usability Scale |

### Heuristic Evaluation Checklist (Nielsen's 10)
- **Visibility of system status:** "Last assessed: 5 min ago" timestamp; confidence meter shows assessment reliability; "Model refreshing..." during updates
- **Match between system and real world:** "Your pet's eating has been consistent this week" not "Classification: NORMAL, features: [bowl_weight_7d_std: 0.12]"; breed-specific context in recommendations
- **User control and freedom:** "Dismiss" on every recommendation; "This doesn't seem right" feedback option; can view history of past assessments
- **Consistency and standards:** Same green/amber/red severity coding as other components; recommendation cards follow same card pattern as monitoring status cards
- **Error prevention:** Recommendation "Apply This Change" navigates with pre-filled values (user doesn't re-enter); "Are you sure you want to dismiss this alert?" for critical anomalies
- **Recognition over recall:** Classification badge always visible at top; confidence meter shows labeled zones, not just a percentage; recommendations use pet's name and specific values
- **Flexibility and efficiency:** Quick users read the summary and act; detailed users expand the feature contribution chart; vets access the full data export
- **Aesthetic and minimalist design:** Insight summary is one paragraph; recommendation cards show only: suggestion + reason + action. No ML jargon visible by default.
- **Help users recognize, diagnose, recover from errors:** If ML model fails to load, show "Assessment temporarily unavailable — last known status: Normal (2 hours ago)" not "Model error 500"
- **Help and documentation:** Tooltip on confidence meter: "This shows how certain the system is about its assessment. High confidence means the pattern is clear and consistent."

---

## 6. Design Handoff Specifications

### Component Library Requirements
| Component | Props/Variants | States |
|-----------|---------------|--------|
| Insight Summary Card | summaryText, classificationLabel, keyHighlights[], lastUpdated | Loading, Current, Stale (>1hr), Error |
| Classification Badge | label (Normal/ReducedAppetite/Overeating/Irregular), confidence, color | Active, Expanded (showing details), Historical |
| Confidence Meter | percentage (0–100), zones (low/moderate/high), thresholds | Loading, Low (red), Moderate (amber), High (green) |
| Feature Contribution Chart | features[] (name, value, description), sorted by magnitude | Loading, Hover Bar, Expanded, Collapsed |
| Recommendation Card | type (optimize/monitor/action), title, reason, actionLabel, severity | Active, Dismissed, Applied, Feedback Given |
| Warning Banner | title, message, causation, suggestedAction, severity | Visible, Reviewed, Dismissed |
| Trend Arrow | direction (up/stable/down), label, color | Improving, Stable, Declining |
| Feedback Button | label, feedbackType (disagree/confirm) | Default, Pressed, Feedback Recorded |

### Spacing & Typography
- **Grid system:** 8px base unit
- **Font:** Inter (primary), system-ui fallback
- **Insight Summary Text:** 16px / 400 weight (narrative body)
- **Insight Summary Key Metric:** 16px / 700 weight, indigo color (e.g., "87% confidence")
- **Classification Badge Label:** 20px / 700 weight, white on colored background
- **Confidence Percentage:** 24px / 700 weight
- **Confidence Zone Label:** 12px / 600 weight, colored by zone
- **Recommendation Title:** 16px / 600 weight
- **Recommendation Body:** 14px / 400 weight
- **Recommendation Action Button:** 14px / 600 weight, indigo
- **Warning Banner Title:** 16px / 700 weight, dark text on amber background
- **Warning Banner Body:** 14px / 400 weight

### Accessibility Requirements
- Classification badge includes `aria-label="Behavior classification: Normal, 87% confidence, high confidence level"`
- Confidence meter has screen reader text describing the zone: "Confidence: 87 percent, rated High"
- Recommendation cards are keyboard navigable: Tab to card, Enter to expand, Tab to action button, Enter to activate
- Warning banners use `aria-live="polite"` (not "assertive" — to avoid alarming screen reader users unnecessarily)
- Feature contribution chart has tabular text alternative for screen readers
- "Apply This Change" navigation includes `aria-label` describing the destination: "Navigate to Schedule settings to apply lunch portion change"
- Color is never the sole indicator — classification badges include text labels, confidence zones include text labels, recommendation severity includes icon + text
- Minimum contrast ratio 4.5:1 for all text (WCAG AA)

---

## 7. Deliverables Checklist

- [ ] Empathy map focused on trust in ML recommendations, decision-making under uncertainty, and vet communication needs
- [ ] Persona card for trust-seeking primary owner + veterinary professional
- [ ] Problem statement and HMW questions for intelligent decision support UX
- [ ] User journey map: "Receiving an anomaly warning and deciding whether to act"
- [ ] Low-fidelity wireframes (sketches for insight summary, classification badge, recommendation cards, feature chart)
- [ ] Information architecture diagram for decision support section (insight flow and cross-component navigation)
- [ ] High-fidelity Figma prototype (desktop + mobile) with interactive recommendation flow
- [ ] Usability test plan with 3–5 decision-support-specific task scenarios
- [ ] Heuristic evaluation report
- [ ] Before/after iteration comparisons (especially for trust-related wording and confidence display)
- [ ] Screen-by-screen design handoff annotations
- [ ] ML output specification document (classification labels, confidence ranges, feature names, recommendation templates)
- [ ] Cross-component navigation specification (Decision Support → Schedule & Control pre-filled flow)
