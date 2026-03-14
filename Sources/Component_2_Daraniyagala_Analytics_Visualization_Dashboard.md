# Component 2: Analytics & Visualization Dashboard

**Assigned To:** IT22360182 / Daraniyagala G.K  
**Topic Area:** Smart IoT Pet Feeding Dashboard  
**Role:** Analytics & Visualization UI/UX Lead  
**Component Question:** *"What pattern is forming?"*

---

## 1. Component Overview

This component is the **chart-driven analytical reasoning interface** of the Smart IoT Pet Feeding Dashboard. It transforms raw feeding data into visual patterns, trends, and comparisons that help pet owners and veterinary professionals understand **how feeding behavior changes over time**. While the Real-Time Monitoring component (Member 1) answers "what is happening now," this component answers "what has been happening over days and weeks — and is there a pattern?"

This is the most visualization-heavy component of the dashboard. It houses all the analytical charts, interactive filters, and comparison views. Every visualization in this component must be justified using visual analytics principles, because the assignment specifically evaluates "appropriate visual communication, visual analytics, interactive charts, and analytical reasoning support."

### Core Screens / Views

| Screen | Purpose |
|--------|---------|
| Daily Intake Trend Chart | Line chart with 7-day moving average showing consumption over selectable time ranges |
| Leftover Trend Chart | Area chart showing leftover food accumulation patterns over time |
| Feeding Time Pattern View | Heatmap (day × hour) showing when the pet eats most/least across the week |
| Weekly Comparison Chart | Grouped bar chart comparing this week vs. last week by meal type |
| Date Range & Metric Filters | Interactive filter bar for time range, meal type, and metric selection |
| Chart Interaction Layer | Tooltips, crosshairs, zoom, pan, and click-to-drill-down behaviors on all charts |
| Visual Comparison View | Split-screen or overlay mode for comparing two different time periods side-by-side |

---

## 2. UX Design Rationale & Justifications

### 2.1 Information Architecture Decisions

**Decision: Filter-first layout — the filter bar is persistently visible at the top of the analytics view, above all charts.**

*Justification:* The proposal's scope explicitly includes "Interactive filters: Time Range Selector (7/14/30/90 days), Meal Type Filter (All/Breakfast/Lunch/Dinner), Metric Selector (Consumption/Dispensed/Leftover/Eating Speed)." Placing filters at the top establishes the **scope of analysis** before the user sees any data. This follows the **overview + filter + detail** pattern from Shneiderman's Visual Information Seeking Mantra. Persistent visibility (not hidden behind a dropdown or hamburger) ensures users always know what data subset they are viewing — directly addressing the Nielsen heuristic of **Visibility of System Status** and preventing the error of misinterpreting filtered data as complete data.

**Decision: Charts arranged vertically in scroll order of decreasing temporal granularity (daily → weekly → patterns).**

*Justification:* This ordering follows the **Inverted Pyramid** information architecture — the most immediately useful chart (daily intake trend) appears first, followed by progressively more complex analysis (weekly comparison, then feeding time heatmap). Users who just want a quick trend check only need to view the first chart. Users who want deeper analysis scroll further. This respects the proposal's finding that users have "varying digital literacy levels" — basic users stop at chart 1, advanced users explore charts 2–4.

**Decision: Every chart includes a plain-English summary sentence above it.**

*Justification:* The proposal emphasizes that users prefer "guided decisions instead of just presenting data." A summary sentence like "Max's consumption has been stable this week — averaging 95g per meal with no significant variation" transforms a chart from a data display into an **interpreted insight**. This applies the semiotic concept of **anchorage** (Barthes, 1977): the text anchors the meaning of the visual, preventing misinterpretation. Without anchorage, a flat line chart could be read as "nothing interesting" or "stagnation" — the summary sentence clarifies the intended reading as "stability is positive."

### 2.2 Visualization Selection Rationale

| Visualization | Data Mapped | Why This Chart Type |
|--------------|-------------|---------------------|
| **Line chart with 7-day moving average** | Daily consumption (grams) over 7/14/30/90 days | Line charts exploit the Gestalt **Principle of Continuity** — the eye naturally follows the trend line, making upward/downward changes immediately perceptible. The 7-day moving average overlay smooths day-to-day noise (normal meal variation), preventing false alarm from isolated low-intake days. This directly implements the proposal's "Time-Series → Line chart with moving average — Justification: Detect trends & seasonality" visualization mapping. The raw data is shown as low-opacity dots while the moving average is a bold line — **Figure-Ground** separation prioritizes the trend over individual data points. |
| **Area chart (stacked)** | Leftover food trend (leftover grams over time) | Area charts are superior to line charts for leftover tracking because the filled area below the line **visually encodes volume** — a larger filled area immediately communicates "more waste." This leverages **pre-attentive area perception**: users perceive large colored areas faster than comparing line heights. The stacked variant can show leftover by meal type (breakfast area + lunch area + dinner area), using the Gestalt **Principle of Similarity** through consistent meal-type colors. |
| **Heatmap (day × hour)** | Feeding time patterns across the week (7 rows × 24 columns) | Heatmaps leverage **pre-attentive color intensity processing** — users perceive high/low consumption cells in under 200ms without conscious reading. The day-hour matrix reveals patterns invisible in line charts: "the pet consistently eats less at Tuesday lunch" or "weekend feeding times shift later." This directly maps to the proposal's "Time-of-Day intake pattern analysis" ML requirement from the backend, providing a visual feedback loop. |
| **Grouped bar chart** | Weekly comparison (this week vs. last week, per meal type) | Grouped bars enable **direct visual comparison** between two discrete categories (current vs. previous week) across subcategories (breakfast, lunch, dinner). Bar charts are preferable to line charts here because the data is discrete (categorical), not continuous. The side-by-side bar arrangement uses the Gestalt **Principle of Proximity** — paired bars for the same meal are perceived as a comparison unit. Color coding (teal for current week, slate for previous) uses **Similarity** to group same-period bars across meals. |
| **Interactive filter bar** | Time range, meal type, metric type selectors | Segmented controls (not dropdowns) are used for time range selection because they provide **immediate visual feedback** of the active state — all options are visible simultaneously, and the selected option is highlighted. This reduces error rate compared to dropdowns (which hide options behind a click) and supports the proposal's "<5% error rate" usability goal. Toggle chips for meal type follow the same principle. |
| **Comparison overlay view** | Two time periods plotted on the same axes | When a user wants to compare "this month vs. last month," an overlay mode plots both periods on shared axes with different opacities. This uses the Gestalt **Principle of Common Region** — shared axes signal that both datasets are comparable. The current period uses full opacity while the comparison period uses 50% opacity, applying **Figure-Ground** to prioritize the present. |

### 2.3 Color System & Semiotic Justification

The analytics view uses a **data-encoding palette** — every color carries analytical meaning:

| Color | Hex | Semiotic Meaning | Usage |
|-------|-----|------------------|-------|
| Indigo | `#6366F1` | Primary data / current period | Main trend line, current-week bars, primary metric |
| Teal | `#14B8A6` | Secondary data / comparison period | Comparison-week bars, overlay trend line |
| Warm Orange | `#F97316` | Breakfast meal type | Breakfast segments in grouped bars, heatmap breakfast rows |
| Teal | `#14B8A6` | Lunch meal type | Lunch segments |
| Indigo | `#6366F1` | Dinner meal type | Dinner segments |
| Emerald Green | `#10B981` | Positive deviation / within range | Data points within normal consumption range |
| Amber | `#F59E0B` | Mild deviation (10–30% from baseline) | Heatmap cells with moderate variation; trend points slightly off-baseline |
| Rose Red | `#EF4444` | Significant deviation (>30% from baseline) | Heatmap cells with high variation; trend outlier markers |
| Cool Gray | `#9CA3AF` | Axis lines, grid, secondary text | Chart grid lines (low opacity), axis labels, inactive filters |

**Semiotic justification for meal-type color assignment:**
- **Breakfast = Warm Orange:** Orange connotes morning (sunrise, warmth) — a culturally widespread association. Users associate warm tones with the start of the day.
- **Lunch = Teal:** A neutral, calm tone for the midday meal — neither warm (morning) nor cool (evening).
- **Dinner = Indigo:** Deep blue/purple connotes evening — aligning with the natural light cycle metaphor.
- This **temporal color gradient** (warm → neutral → cool) creates a natural reading order across meal types without requiring labels on every chart.

### 2.4 Gestalt Principles Applied

| Principle | Application | Design Decision |
|-----------|------------|-----------------|
| **Proximity** | Filter controls grouped together in a sticky bar; chart summaries placed directly above their charts | Users perceive "filter bar = scope control" as a unit, and "summary + chart = one analytical insight" as a unit |
| **Similarity** | Breakfast is always warm orange across line chart, bar chart, heatmap, and comparison view | Cross-chart color consistency means users learn the color code once and apply it everywhere — supporting **recognition over recall** |
| **Continuity** | Line chart uses smooth cubic interpolation for the moving average overlay | The smooth line is easier to follow perceptually; jagged lines suggest discontinuity and instability, which would be misleading for a smoothed average |
| **Figure-Ground** | Chart data (lines, bars, heatmap cells) rendered at full opacity against a minimal grid at 10% opacity | Light grid lines provide spatial reference without competing with data for visual attention. No heavy borders or background fills. |
| **Closure** | Heatmap uses a bordered grid where each cell is a distinct rectangle; even if some cells are empty (no feeding at 3 AM), users perceive the complete 7×24 matrix | The grid structure implies completeness — "these are all the time slots, and the blank ones mean no feeding occurred" |
| **Common Fate** | When a filter changes (e.g., switching from 7-day to 30-day range), all charts animate their transition simultaneously | Synchronized animation signals that all charts respond to the same filter — they share the same analytical context |

### 2.5 Chart Interaction Design

All charts support a consistent interaction vocabulary:

| Interaction | Behavior | Justification |
|------------|----------|---------------|
| **Hover** | Shows tooltip with exact value, date, and contextual comparison ("95g — 3g above 7-day average") | Tooltips provide precision without cluttering the chart surface (Tufte's principle of data-ink ratio) |
| **Click data point** | Highlights the data point and shows a mini-detail panel below the chart | Follows Shneiderman's "details on demand" — users opt in to deeper information |
| **Pinch-to-zoom (mobile) / Scroll-zoom (desktop)** | Zooms into a narrower time range on the x-axis | Enables exploration of dense time-series data without requiring filter changes |
| **Drag-to-pan** | Pans along the time axis when zoomed in | Complementary to zoom — together they enable fluid navigation of long time ranges |
| **Long press / Right-click** | Opens context menu: "Compare with previous period" / "Export this chart" | Power-user shortcuts for analytical workflows |

*Justification:* These interactions follow the **direct manipulation** paradigm (Shneiderman, 1983): the user operates on the data representation itself rather than through indirect controls. This reduces the gulf of execution — the distance between the user's intent ("I want to see February in more detail") and the required action (zoom into February on the chart).

### 2.6 Responsive Design Strategy

| Breakpoint | Layout Approach | Rationale |
|-----------|-----------------|-----------|
| **Desktop (>1024px)** | Sticky filter bar (top) → Daily intake chart (full width) → Leftover + Weekly comparison (side-by-side, 50/50) → Heatmap (full width) | Side-by-side charts maximize comparison efficiency on wide screens; the heatmap needs full width for 24 columns to remain readable |
| **Tablet (768–1024px)** | Filter bar (full width, horizontally scrollable if needed) → All charts stacked vertically (full width) | Charts need horizontal space for time axes; stacking preserves readability |
| **Mobile (<768px)** | Filter bar as collapsible drawer (tap "Filters" chip to expand) → Charts stacked vertically → Heatmap simplified to 7×3 (day × morning/afternoon/evening) instead of 7×24 | The 7×24 heatmap is unreadable on a 375px screen; collapsing to 3 time buckets maintains the insight ("mornings vs. evenings") while fitting mobile. Filter drawer prevents permanent screen space consumption. |

*Justification:* The mobile heatmap simplification is a deliberate **responsive content adaptation**, not just a layout change. This follows the principle that responsive design should adapt the *information granularity*, not just the *layout*, to the device context. A mobile user reviewing analytics likely wants high-level patterns, not hour-by-hour granularity.

---

## 3. Key Interaction Patterns

### 3.1 Filter → Update → Interpret Flow
```
User selects "30 days" on time range segmented control
    → All charts animate to show 30-day data range
    → Summary sentences update: "Over the past 30 days, Max's average intake was 93g..."
    → Moving average recalculates for the new range
    → Heatmap fills with more data, revealing weekly patterns

User toggles "Breakfast only" on meal type filter
    → Charts filter to show only breakfast data
    → Summary updates: "Breakfast consumption has decreased by 8% over the past 30 days"
    → Weekly comparison shows only breakfast bars
```

*Justification:* This filter-chart binding is the core analytical interaction. **Immediate visual feedback** on filter change (animated transitions) confirms to the user that their action was registered and applied. The summary sentence update is critical — it provides **interpretive anchorage** for the new data view.

### 3.2 Drill-Down from Chart to Event
```
User clicks a data point on the daily intake chart (e.g., Feb 12, 78g)
    → Mini panel appears below the chart:
        → "Feb 12 — Breakfast: 78g consumed (target: 120g — 35% under)"
        → Behavior label: "Reduced appetite — Low confidence (62%)"
        → Environmental context: "Temperature: 31°C (above normal)"
        → Camera snapshot thumbnail (if available)
        → Link: "View full feeding event details →"
```

*Justification:* This connects the analytical pattern view to the individual event level, completing the Shneiderman mantra cycle: Overview (trend chart) → Filter (time/meal selection) → Detail (individual event).

### 3.3 Period Comparison Mode
```
User taps "Compare" button on the weekly comparison chart
    → Modal: "Compare current range with..."
        → "Previous period" (auto: if viewing 7 days, compare to prior 7 days)
        → "Same period last month"
        → "Custom date range"
    → Selection applies overlay on all charts:
        → Daily intake: current line (full opacity) + comparison line (50% opacity, dashed)
        → Summary: "Compared to the previous week, consumption is up 12%"
```

### 3.4 Chart Export
```
Long-press / Right-click on any chart
    → Context menu:
        → "Download as PNG" (chart image)
        → "Download data as CSV"
        → "Share chart" (copy link to specific chart with current filters)
```

---

## 4. User Research Focus (Individual Contribution)

Daraniyagala's individual user research should target:

1. **Interview questions specific to analytics and visualization:**
   - "When you look at a chart showing your pet's eating over a week, what is the first thing you look for?"
   - "Would you prefer seeing grams consumed, or percentage of the target portion?"
   - "How many days of feeding history would you most want to see at a glance — 7, 14, 30, or 90?"
   - "If a chart showed that your pet ate less on Tuesdays, would that be useful to you? What would you do with that information?"
   - "Do you find line charts, bar charts, or heatmaps easier to understand?"

2. **Task simulation scenarios:**
   - "Using this prototype, find out whether your pet's consumption has increased or decreased over the last 2 weeks."
   - "Compare this week's breakfast eating to last week's. Is there a difference?"
   - "Your pet has been eating less — find which day of the week and which meal has the biggest drop."
   - "Filter the charts to show only dinner data for the last 30 days."
   - "Find the exact amount your pet ate on February 12th."

3. **Persona focus:** Information-seeking pet owner (25–45, comfortable with apps, checks data regularly, wants to understand patterns)

---

## 5. Usability Evaluation Plan (Individual)

| Metric | Target | Measurement Method |
|--------|--------|--------------------|
| Task success: identify trend direction | ≥90% | Can user correctly state "increasing," "decreasing," or "stable" from the trend chart? |
| Task success: apply filters correctly | ≥85% | Can user filter to "breakfast only, last 30 days" without error? |
| Time to identify weekly pattern | <30 seconds | Stopwatch from task prompt to correct answer |
| Chart interpretation accuracy | ≥85% | Can user correctly read a specific value from a chart using tooltip? |
| Error rate | <5% | Misinterpreting chart data, applying wrong filter, reading wrong chart |
| Subjective satisfaction | SUS >75 | System Usability Scale |

### Heuristic Evaluation Checklist (Nielsen's 10)
- **Visibility of system status:** Active filter selections always visible; chart loading indicators; "Showing data for: last 30 days, all meals" label
- **Match between system and real world:** "Grams consumed" not "consumed_grams"; meal names (Breakfast/Lunch/Dinner) not enum values; dates in local format
- **User control and freedom:** "Reset all filters" button; undo filter changes; pinch-to-zoom is reversible
- **Consistency and standards:** Same meal colors across all charts; same filter behavior on every chart; tooltip format is consistent
- **Error prevention:** If a filter combination yields no data, show "No meals found for this selection — try expanding the date range" with illustration, not a blank chart
- **Recognition over recall:** Active filters are visually highlighted (not hidden in a dropdown state); chart legends are always visible
- **Flexibility and efficiency:** Keyboard shortcuts for power users (1/2/3/4 for time range; B/L/D for meal filter)
- **Aesthetic and minimalist design:** Maximum data-ink ratio; no decorative chart elements (no 3D bars, no unnecessary gridlines, no chart borders)
- **Help users recognize, diagnose, recover from errors:** If chart data fails to load, show "Unable to load chart data — tap to retry" with retry button
- **Help and documentation:** Tooltip on heatmap: "This chart shows when your pet eats the most. Darker squares mean higher consumption at that time of day."

---

## 6. Design Handoff Specifications

### Component Library Requirements
| Component | Props/Variants | States |
|-----------|---------------|--------|
| Intake Line Chart | dailyData[], timeRange, mealFilter, showMovingAverage (boolean) | Loading, No Data, Hover Tooltip, Zoomed, Comparison Overlay |
| Leftover Area Chart | leftoverData[], timeRange, mealFilter, stackByMeal (boolean) | Loading, No Data, Hover, Filtered |
| Feeding Time Heatmap | weekData[7][24] (desktop) or weekData[7][3] (mobile), colorScale | Loading, Hover Cell, Click Cell, No Data |
| Weekly Comparison Bar Chart | currentWeek[], previousWeek[], mealTypes[] | Loading, Hover Bar, Comparison Active, No Data |
| Filter Bar | timeRange (7/14/30/90), mealType (all/B/L/D), metric (consumed/dispensed/leftover/speed) | Active, Collapsed (mobile), Expanded (mobile) |
| Chart Summary Sentence | summaryText, trendDirection (up/down/flat), percentChange | Loading, Has Insight, No Data |
| Comparison Overlay Toggle | isComparing (boolean), comparisonRange | Active, Inactive |
| Chart Tooltip | dataPoint, date, value, comparison, context | Visible, Hidden |

### Spacing & Typography
- **Grid system:** 8px base unit
- **Font:** Inter (primary), system-ui fallback
- **Chart Title:** 16px / 600 weight
- **Summary Sentence:** 14px / 400 weight, indigo color for emphasis on key numbers
- **Axis Labels:** 11px / 400 weight, cool gray
- **Tooltip Title:** 13px / 600 weight
- **Tooltip Body:** 12px / 400 weight
- **Filter Label:** 13px / 500 weight
- **Filter Active State:** 13px / 600 weight, indigo background with white text
- **KPI in Summary:** 20px / 700 weight (e.g., "93g average")

### Accessibility Requirements
- All charts include `aria-label` summary descriptions (e.g., "Line chart showing daily food consumption over the last 30 days, with a 7-day moving average trend line")
- Color is never the sole differentiator — meal types also use line style (solid/dashed/dotted) and point shape (circle/square/triangle)
- Heatmap cells have screen reader text: "Monday 8 AM: 95 grams consumed"
- Filter state is announced to screen readers on change: "Now showing: breakfast only, last 30 days"
- Keyboard navigation: Tab to filter controls, arrow keys to change selection, Tab to charts, arrow keys to navigate data points
- Minimum contrast ratio 4.5:1 for all text labels and axis markings (WCAG AA)
- Chart export as CSV provides data in screen-reader-compatible tabular format

---

## 7. Deliverables Checklist

- [ ] Empathy map focused on data interpretation needs, chart preferences, and analytical workflows
- [ ] Persona card for information-seeking pet owner (25–45, regular app user)
- [ ] Problem statement and HMW questions for feeding analytics visualization
- [ ] User journey map: "Investigating why my pet's consumption dropped this week"
- [ ] Low-fidelity wireframes (sketches for chart layout, filter bar, heatmap, comparison view)
- [ ] Information architecture diagram for analytics section (chart hierarchy and filter relationships)
- [ ] High-fidelity Figma prototype (desktop + mobile) with interactive filter states
- [ ] Usability test plan with 3–5 analytics-specific task scenarios
- [ ] Heuristic evaluation report
- [ ] Before/after iteration comparisons (especially for chart readability and filter usability)
- [ ] Screen-by-screen design handoff annotations
- [ ] Visualization specification document (axis ranges, color mapping, tooltip content, empty states per chart)
- [ ] Chart interaction specification (hover, click, zoom, pan, export behaviors)
