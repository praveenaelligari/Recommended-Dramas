# Quick Guide: Add IMDb Posters (YOU control the quality!)

## ✅ EASIEST METHOD - Copy from IMDb

### Step-by-Step:

1. **Open IMDb**: Go to https://www.imdb.com
2. **Search**: Type drama name (e.g., "Crash Landing on You")
3. **Click the drama** from search results
4. **Right-click the poster** on the left side
5. **Select**: "Copy image address" or "Copy image location"
6. **Open**: `dramas.js` file
7. **Find your drama** and add the poster URL:

```javascript
{
    id: 16,
    title: "Crash Landing on You",
    genre: "Romance, Comedy",
    year: "2019-2020",
    poster: "PASTE_YOUR_IMDB_URL_HERE",  // ← Paste here!
    description: "..."
}
```

### Example IMDb URLs Format:
```
https://m.media-amazon.com/images/M/[CODE]._V1_.jpg
```

---

## 🔥 TOP 20 DRAMAS TO ADD FIRST

Just search these on IMDb and copy poster URLs:

1. ✅ Vincenzo (Already working!)
2. □ Crash Landing on You
3. □ Business Proposal  
4. □ True Beauty
5. □ Extraordinary Attorney Woo
6. □ Queen of Tears
7. □ Lovely Runner
8. □ Hometown Cha-Cha-Cha
9. □ It's Okay to Not Be Okay
10. □ Boys Over Flowers
11. □ Secret Garden
12. □ Mouse
13. □ Flower of Evil
14. □ Start-Up
15. □ The Uncanny Counter
16. □ Moving
17. □ Semantic Error
18. □ The King: Eternal Monarch
19. □ Our Beloved Summer
20. □ Taxi Driver

---

## 💡 PRO TIP

**IMDb is THE BEST because:**
- ✅ All images load perfectly
- ✅ High quality official posters
- ✅ Works worldwide
- ✅ No CORS restrictions
- ✅ Fast CDN (Amazon servers)

---

## 📝 Template to Use

Copy this and fill in:

```javascript
{ 
    id: X, 
    title: "Drama Name", 
    genre: "Genre", 
    year: "Year",
    poster: "IMDb_URL_HERE"
},
```

---

**Need help? Just paste the IMDb poster URLs here and I'll add them to your dramas.js file!**
