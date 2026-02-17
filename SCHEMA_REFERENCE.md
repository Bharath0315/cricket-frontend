# Appwrite Database Schema Reference

## Collection: teams

| Field | Type | Required | Array? | Notes |
|-------|------|----------|--------|-------|
| name | string | ✅ YES | ❌ No | Team name |
| sport | string | ✅ YES | ❌ No | cricket/kabaddi/volleyball |
| captain | string | ✅ YES | ❌ No | Captain name |
| players | string | ✅ YES | ❌ No | Store as JSON string: `[{"name":"Player","isCaptain":false}]` |
| matches | integer | ❌ No | ❌ No | Default: 0 |
| wins | integer | ❌ No | ❌ No | Default: 0 |
| points | integer | ❌ No | ❌ No | Default: 0 |
| registeredAt | datetime | ✅ YES | ❌ No | ISO timestamp |

**Example players JSON:**
```json
[
  {"name": "Virat Kohli", "isCaptain": true},
  {"name": "Rohit Sharma", "isCaptain": false}
]
```

---

## Collection: matches

| Field | Type | Required | Array? | Notes |
|-------|------|----------|--------|-------|
| team1 | string | ✅ YES | ❌ No | Team 1 name |
| team2 | string | ✅ YES | ❌ No | Team 2 name |
| team1_name | string | ❌ No | ❌ No | Display name (defaults to team1) |
| team2_name | string | ❌ No | ❌ No | Display name (defaults to team2) |
| sport | string | ✅ YES | ❌ No | cricket/kabaddi/volleyball |
| status | string | ✅ YES | ❌ No | upcoming/live/completed |
| team1_score | integer | ❌ No | ❌ No | Default: 0 |
| team2_score | integer | ❌ No | ❌ No | Default: 0 |
| runs | integer | ❌ No | ❌ No | Cricket only, default: 0 |
| wickets | integer | ❌ No | ❌ No | Cricket only, default: 0 |
| overs | string | ❌ No | ❌ No | Cricket only, format: "18.5" |
| result | string | ❌ No | ❌ No | Match result text, null until completed |
| venue | string | ✅ YES | ❌ No | Stadium/location |
| match_date | string | ✅ YES | ❌ No | Format: "2025-02-10" |
| createdAt | string | ❌ No | ❌ No | ISO timestamp |

---

## Collection: achievements

| Field | Type | Required | Array? | Notes |
|-------|------|----------|--------|-------|
| sport | string | ✅ YES | ❌ No | cricket/kabaddi/volleyball |
| category | string | ✅ YES | ❌ No | highest_scores/most_wickets/etc |
| player | string | ❌ No | ❌ No | Player name (if player achievement) |
| team | string | ❌ No | ❌ No | Team name (if team achievement) |
| value | integer | ✅ YES | ❌ No | The numeric value (runs, wickets, etc) |
| opponent | string | ✅ YES | ❌ No | Opponent name |
| match_date | string | ✅ YES | ❌ No | Format: "2025-02-10" |
| label | string | ✅ YES | ❌ No | Unit label: "runs", "wickets", "points" |

**Categories by Sport:**
- Cricket: `highest_scores`, `most_wickets`, `highest_team`
- Kabaddi: `highest_raids`, `most_tackles`, `highest_team`
- Volleyball: `highest_margin`, `most_points`

---

## Indexes to Create

### teams collection:
- `idx_sport` → sport (for filtering by sport)
- `idx_name` → name (for searching)

### matches collection:
- `idx_status` → status (for finding live/upcoming/completed)
- `idx_sport` → sport (for filtering)
- `idx_date` → match_date (for sorting by date)

### achievements collection:
- `idx_sport` → sport (for filtering)
- `idx_category` → category (for grouping)

---

## Document ID

All documents use auto-generated IDs:
- Appwrite generates unique ID when you create document
- In code: `ID.unique()` or `"unique()"`

---

## Quick Reference: Required Fields Only

### Creating a Team (minimum):
```javascript
{
  name: "Mumbai Tigers",
  sport: "cricket",
  captain: "Rohit Sharma",
  players: JSON.stringify([{name: "Rohit", isCaptain: true}]),
  registeredAt: new Date().toISOString()
}
```

### Creating a Match (minimum):
```javascript
{
  team1: "Mumbai Tigers",
  team2: "Delhi Dynamos",
  sport: "cricket",
  status: "upcoming",
  venue: "Wankhede Stadium",
  match_date: "2025-02-10"
}
```

### Creating an Achievement (minimum):
```javascript
{
  sport: "cricket",
  category: "highest_scores",
  player: "Virat Kohli",
  value: 112,
  opponent: "Delhi Dynamos",
  match_date: "2025-02-10",
  label: "runs"
}
```
