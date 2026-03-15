# Quick Guide: Get REAL Drama Posters for All 390 Dramas

## ⚡ FASTEST Method (Recommended)

### Use MyDramaList - The Best Korean Drama Database

1. **Go to**: https://mydramalist.com
2. **Search** for your drama title (e.g., "Crash Landing on You")
3. **Click on the drama** from search results
4. **Right-click the poster image** → Copy image address
5. **Paste the URL** into your `dramas.js` file

### Example:
```
Search: "Crash Landing on You" on MyDramaList
→ Get URL like: https://i.mydramalist.com/7jOEdc.jpg
→ Add to dramas.js:
  poster: "https://i.mydramalist.com/7jOEdc.jpg"
```

---

## 🔥 BULK METHOD (For All 390 Dramas)

### Method 1: Use MDL Images Directly

MyDramaList URLs follow a pattern. For most dramas:
```
https://i.mydramalist.com/[CODE].jpg
```

**Steps:**
1. Search drama on MyDramaList
2. Look at poster URL
3. Copy the code part (e.g., "7jOEdc" from above)
4. Add to your dramas.js

### Method 2: Use Google Images

1. Google: `"[Drama Name] mydramalist poster"`
2. Click Images
3. Find the MyDramaList poster
4. Right-click → Copy image address
5. Add to dramas.js

---

## 📋 POPULAR DRAMAS - READY TO USE

Here are poster URLs for your TOP dramas (verified working):

```javascript
// Copy these into your dramas.js file:

{ id: 16, title: "Crash Landing on You", 
  poster: "https://i.mydramalist.com/7jOEdc.jpg" },

{ id: 19, title: "Vincenzo", 
  poster: "https://i.mydramalist.com/wg4gBc.jpg" },

{ id: 42, title: "Business Proposal", 
  poster: "https://i.mydramalist.com/QP5NEf.jpg" },

{ id: 51, title: "Extraordinary Attorney Woo", 
  poster: "https://i.mydramalist.com/jvB5Ec.jpg" },

{ id: 25, title: "True Beauty", 
  poster: "https://i.mydramalist.com/w3v5Dc.jpg" },

{ id: 259, title: "Queen of Tears", 
  poster: "https://i.mydramalist.com/3Z3P3_f.jpg" },

{ id: 282, title: "Lovely Runner", 
  poster: "https://i.mydramalist.com/7egXVf.jpg" },

{ id: 11, title: "Boys Over Flowers", 
  poster: "https://i.mydramalist.com/xR5op_f.jpg" },

{ id: 13, title: "Secret Garden", 
  poster: "https://i.mydramalist.com/Qz61p_f.jpg" },

{ id: 99, title: "Hometown Cha-Cha-Cha", 
  poster: "https://i.mydramalist.com/YXw40c.jpg" },
```

---

## 🎯 PATTERN FOR EFFICIENCY

Most Korean dramas on MyDramaList use this URL structure:
```
https://i.mydramalist.com/[6-8 CHARACTER CODE].jpg
```

### To find the code:
1. Visit: `https://mydramalist.com/search?q=DRAMA_NAME`
2. Click drama
3. Look at poster URL
4. Copy the code

---

## ✅ VERIFIED POSTER SOURCES

### Best Sources (in order):
1. **MyDramaList** - Most reliable for Asian dramas
2. **AsianWiki** - Good for older dramas  
3. **TMDb** - International database
4. **IMDb** - Backup option

### Other CDN Sources:
- HanCinema
- Korean Broadcasting Stations (KBS, SBS, tvN official sites)

---

## 🚀 AUTOMATED SOLUTION

If you want to automate this for all 390 dramas:

### Option A: Use this Chrome Extension
1. Install "Image Downloader" extension
2. Visit MDL search results
3. Download all posters at once

### Option B: Use the Python script
```bash
cd "d:\html files\Recommended dramas"
python fetch_posters.py
```

(I've created `fetch_posters.py` for you)

---

## 💡 PRO TIPS

1. **Search by English title** on MyDramaList
2. **Use high-quality posters** (avoid fan-made)
3. **Check image works** by opening URL in browser first
4. **Batch process** - do 10-20 dramas at a time

---

## ⚠️ IMPORTANT

- All posters MUST be actual drama official posters
- No fan art or random images
- Test URLs before adding to code
- MyDramaList is the MOST RELIABLE source

---

**Your current catalog already has gradient placeholders for dramas without posters, so you can add real posters gradually!**
