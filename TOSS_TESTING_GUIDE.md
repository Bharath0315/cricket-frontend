# 🪙 TOSS CONFIGURATION - TESTING GUIDE

## 🔧 Recent Fixes Applied

### 1. **Improved UI Setup Function**
- Changed from `classList.toggle()` to explicit `add/remove`
- Added console logging for debugging
- Ensures correct buttons show for each sport

### 2. **Enhanced Toss Selection Functions**
- Added explicit removal of 'selected' class before adding
- Added console logging
- Better visual feedback

### 3. **Improved Completion Check**
- Added detailed console logging
- Visual feedback on Confirm button (opacity/cursor)
- Better state tracking

---

## 🧪 HOW TO TEST TOSS CONFIGURATION

### Step 1: Open Browser Console
1. Open admin-scoring.html in browser
2. Press **F12** to open Developer Tools
3. Click on **Console** tab
4. You should see messages like:
   ```
   DOM Loaded - Initializing match...
   Initializing match...
   Match ID: match_xxx
   Sport from URL: cricket (or kabaddi/volleyball)
   Final Sport: cricket
   Setting up UI for sport: cricket
   UI setup complete for cricket
   ```

### Step 2: Verify Sport-Specific Buttons

**For Cricket:**
- Should see: "Batting" and "Bowling" buttons
- Should NOT see: "To Ride", "To Court", "To Serve", "To Receive"

**For Kabaddi:**
- Should see: "To Ride" and "To Court" buttons
- Should NOT see: "Batting", "Bowling", "To Serve", "To Receive"

**For Volleyball:**
- Should see: "To Serve" and "To Receive" buttons
- Should NOT see: "Batting", "Bowling", "To Ride", "To Court"

### Step 3: Test Selection Flow

1. **Click Team 1 or Team 2**
   - Console: "Toss winner selected: Team 1"
   - Button should highlight

2. **Click Choice Button**
   - Console: "Toss choice selected: bat" (or ride/serve)
   - Button should highlight

3. **Check Confirm Button**
   - Console: "Checking toss completion: {winner: 1, choice: 'bat', isComplete: true}"
   - Confirm button should become enabled (no longer grayed out)

4. **Click Confirm Toss**
   - Toss section should hide
   - Scoring controls should appear

---

## 🐛 IF TOSS IS NOT WORKING

### Check Console for Errors:

**Red Error Messages?**
- Screenshot the error
- Check if match ID is loaded
- Verify sport parameter in URL

**Buttons Not Showing?**
```javascript
// In console, type:
console.log('Current sport:', matchState.sport);
console.log('Cricket buttons:', document.querySelectorAll('[data-choice="bat"]').length);
console.log('Kabaddi buttons:', document.querySelectorAll('[data-choice="ride"]').length);
console.log('Volleyball buttons:', document.querySelectorAll('[data-choice="serve"]').length);
```

**Buttons Not Highlighting?**
```javascript
// In console, type:
console.log('Toss winner:', matchState.tossWinner);
console.log('Toss choice:', matchState.tossChoice);
```

**Confirm Button Still Disabled?**
```javascript
// In console, type:
checkTossComplete();
```

---

## 📋 EXPECTED BEHAVIOR BY SPORT

### 🏏 Cricket
```
Toss Winner: [Team 1] [Team 2]
Choice: [Batting] [Bowling]
```

### 🤼 Kabaddi
```
Toss Winner: [Team 1] [Team 2]
Choice: [To Ride] [To Court]
```

### 🏐 Volleyball
```
Toss Winner: [Team 1] [Team 2]
Choice: [To Serve] [To Receive]
```

---

## ⚠️ COMMON ISSUES & FIXES

### Issue 1: All choice buttons visible
**Fix:** Check console for "Setting up UI for sport: [sport]" message

### Issue 2: Can't select choice
**Fix:** Make sure to select winner first, then choice

### Issue 3: Confirm button never enables
**Fix:** Check console for completion status

### Issue 4: Wrong sport buttons showing
**Fix:** Verify URL has `?sport=cricket` (or kabaddi/volleyball)

---

## ✅ VERIFICATION CHECKLIST

- [ ] Console shows "DOM Loaded" message
- [ ] Console shows correct sport
- [ ] Correct buttons visible for sport
- [ ] Click Team 1/2 highlights button
- [ ] Click choice highlights button
- [ ] Confirm button enables after both selections
- [ ] Clicking Confirm hides toss section
- [ ] Scoring controls appear

---

## 🎯 QUICK TEST IN BROWSER CONSOLE

Copy and paste this into console to verify everything:

```javascript
// Test 1: Check sport
console.log('✓ Sport:', matchState.sport);

// Test 2: Check visible buttons
const visibleBtns = document.querySelectorAll('#tossChoiceOptions .choice-btn:not(.hidden)');
console.log('✓ Visible buttons:', visibleBtns.length);
visibleBtns.forEach(btn => console.log('  -', btn.textContent));

// Test 3: Check toss state
console.log('✓ Toss winner:', matchState.tossWinner);
console.log('✓ Toss choice:', matchState.tossChoice);

// Test 4: Test select functions
selectTossWinner(1);
console.log('✓ Selected Team 1');

// For Cricket:
if (matchState.sport === 'cricket') {
    selectTossChoice('bat');
    console.log('✓ Selected Batting');
}

// Check if complete
console.log('✓ Is complete:', !!matchState.tossWinner && !!matchState.tossChoice);
```

---

## 🚀 STATUS

**All toss functionality has been fixed and enhanced with:**
- ✅ Better button visibility logic
- ✅ Improved selection handling
- ✅ Enhanced visual feedback
- ✅ Detailed console logging
- ✅ Proper state management

**The toss configuration should now work correctly for all 3 sports!**
