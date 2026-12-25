# Bingo night

Live 75-ball bingo. One person calls on a desktop, and everyone else plays on a phone. Players don't need an account.

Allow about 15 minutes, on a computer. You need a free GitHub account and a Google account.

| File | What it does |
| --- | --- |
| `index.html` | The game: caller board and player cards |
| `firebase-config.js` | Your Firebase settings (you fill this in) |
| `database.rules.json` | Security rules (you paste these into Firebase) |

Firebase moves its menus from time to time. If a name below doesn't match, use the search box in the console.

## Part 1: Firebase (passes the calls to the phones)

### Step 1. Create a project

1. Go to <https://console.firebase.google.com> and sign in with Google.
2. Create a new project and name it, for example `bingo-night`.
3. Google Analytics and Gemini are optional. You can turn both off.
4. Click **Create project**. Stay on the free Spark plan; no card is needed.

### Step 2. Create the database

1. Open **Databases & Storage > Realtime Database**. Don't pick Firestore, which is a different product.
2. Click **Create database**.
3. Choose the location nearest you.
4. Choose **Locked mode**, then finish.

### Step 3. Turn on anonymous sign-in

This lets the game tell phones apart. Players never see a sign-in screen.

1. Open **Security > Authentication**. Click **Get started** if it appears.
2. On the **Sign-in method** tab, choose **Anonymous**, enable it and save.

### Step 4. Publish the security rules

These stop players from calling balls or seeing the caller PIN. The game won't run without them.

1. Go back to **Realtime Database** and open the **Rules** tab.
2. Delete everything in the box.
3. Open `database.rules.json` in a text editor, copy all of it, and paste it in.
4. Click **Publish**.

### Step 5. Copy your settings into the game

1. Go to the project overview page and click the **Web** icon (`</>`). If you don't see it, click **Add app** first.
2. Enter any nickname. Leave Firebase Hosting unticked. Click **Register app**.
3. Firebase shows a `firebaseConfig` block. Keep that page open.
4. Open `firebase-config.js` in a text editor. Replace each `PASTE_YOURS` with the matching value, keeping the quote marks. Ignore any extra values Firebase shows.
5. If there is no `databaseURL` in the block, copy the address at the top of the **Realtime Database > Data** tab. It starts with `https://` and ends in `firebaseio.com` or `firebasedatabase.app`.
6. Save the file.

These values are safe to publish. They identify your project, and the rules from step 4 protect it. GitHub may still email you about an exposed Google API key. For this file, that is expected.

## Part 2: GitHub Pages (serves the page)

### Step 6. Upload the files

1. On <https://github.com>, create a new repository, for example `bingo`. Make it **Public**, which free accounts need for Pages.
2. On the new repository's page, choose **uploading an existing file**.
3. Drag in the four files themselves, not the zip or the folder. `index.html` must be at the top level.
4. Click **Commit changes**.

### Step 7. Turn on Pages

1. In the repository, open **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then click **Save**.
4. Wait a few minutes and refresh. Your address appears, in the form `https://YOUR-NAME.github.io/bingo/`.

## Part 3: Play

**Caller**

1. Open the address on a computer. Choose a caller PIN of at least 6 characters and click **Open the caller board**.
2. Players scan the QR code, or open the address and type the four-letter room code.
3. Call balls with the button or space bar, or start auto-call.
4. When someone claims bingo, their card appears already checked. Click **Confirm winner**.
5. When you finish, click **Close this room** to delete the room's data.

To move to another computer, open the address there and enter the same room code and PIN.

**Players**

Enter a name and tap numbers as they are called, or tick **Daub my numbers for me**. The Bingo button unlocks when the card wins.

Do a trial run with one phone before the real game.

## Good to know

- Firebase's free plan allows 100 connections at once, so plan for fewer than 100 people, counting the caller.
- Firebase limits how many new players can join from one network in a short time. A large group on the same Wi-Fi may need some phones on mobile data.
- Use a PIN you don't use anywhere else. Anyone with access to your Firebase project can read it.
- Anyone who finds your address can open their own room. They can't touch yours without its PIN.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| "Paste your Firebase settings" | Finish step 5 and upload `firebase-config.js` again |
| "databaseURL is missing" | Step 5, item 5 |
| "Anonymous sign-in is off" | Step 3 |
| "Firebase refused…" | Step 4. Paste the whole file and click **Publish** |
| "Can't reach Firebase" | Check the connection, then check `databaseURL` for typos |
| A 404 page on GitHub | Wait a few minutes, then check that `index.html` is at the top level |
| An old version after a change | Wait a few minutes, then reload the page |
