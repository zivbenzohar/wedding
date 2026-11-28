# Our Wedding Plan

A private wedding-planning site for two: to-do list, venues and vendors, available dates per venue,
budget (planned vs. actual), price-per-guest calculator, ideas board and guest list.
Plain HTML/CSS/JS, hosted on GitHub Pages, data in Firebase (Firestore) behind Google sign-in.

## Files
- `app.html` – the whole page (design + logic). Edit this one.
- `build.py` – turns `app.html` into `index.html` (adds the page head and the Firebase connection). Run `python3 build.py` after editing.
- `store-firebase.js` – Google sign-in and saving to Firestore.
- `firebase-config.js` – the Firebase project's web settings.
- `firestore.rules` – who may read/write (only the two of us).
- `salim.mp3` – the background song (add it yourself; the music button appears once the file exists).

## One-time setup
1. **Firebase → Authentication → Sign-in method:** enable **Google**.
2. **Firebase → Authentication → Settings → Authorized domains:** add `zivbenzohar.github.io`.
3. **Firebase → Firestore Database → Rules:** paste `firestore.rules` (with both Gmail addresses filled in) and click **Publish**.
4. **GitHub → this repo → Settings → Pages:** Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`, Save.
5. The site will be at **https://zivbenzohar.github.io/wedding/**.
