PICTURES & LOGOS (admin)
------------------------
Every client has two picture boxes:
  LOGO     the square picture beside the name (replaces the letters)
  PICTURE  the GUI screenshot on the card and page
Put a picture in any of these ways:
  - drag it straight from Google Images (or any website) onto the box
  - drag a file from your desktop / a folder onto the box
  - copy a picture, hover the box, press Ctrl+V
  - paste a picture link into the line under the box and press Enter
  - click the box to pick a file
Connect the site folder first so the pictures are saved as real files.
When connecting, you can pick the outer folder: the admin finds the
real site folder inside it by itself.

MINECRAFT IN THE GAME SLOTS
---------------------------
Minecraft is now a slot in "Pick your game" (no separate menu link).
Clicking it opens the page with all the clients.

FATAL CHEATS — WEBSITE TEMPLATE

PROJECT STRUCTURE
- index.html       Main website
- styles.css       Red/black visual design and responsive layout
- app.js           Navigation, catalog search, category and product pages
- products.js      Edit product names, versions, descriptions, features and download paths
- downloads/fortnite/
- downloads/valorant/
- downloads/rob-run/
- downloads/hwid-spoofers/

ADD YOUR EXECUTABLES (old manual way - no longer needed, see EASY DOWNLOADS below)
1. Put each product's Windows EXE in its matching downloads folder.
2. Open products.js.
3. Edit the matching product entry's file property to the relative file path.
   Example: file: "downloads/fortnite/your-file.exe"
4. Set fileName to the exact filename.
5. Update product name, version, release date, status, description, features,
   requirements and release notes with accurate information.
6. Save and test the website locally before publishing.

CUSTOMIZE
- Change the Discord invite in products.js: FATAL_SETTINGS.discord
- Change colors in styles.css (search for #f04a83, #ed3e78 and related red/pink values).
- Add more products by copying an entry in products.js and giving it a unique id.
- Use the category values: fortnite, valorant, rob-run, hwid-spoofers.

PREVIEW
Open index.html in your browser, or run a local static server:
  python -m http.server 8000
Then visit http://localhost:8000

PUBLISH
Upload the entire folder, including downloads/, to Netlify or another static host.
Large EXE files may exceed static-host upload or bandwidth limits. For larger files,
use a file hosting/storage service with appropriate access controls and link the
download URL in products.js.

IMPORTANT
This is a static front-end template. It does not include any EXE files, checkout,
user accounts, license-key delivery, payment processing, or a backend status API.
Product details and sample review cards are placeholders; replace them before launch.
Only distribute software you own or are authorized to distribute. Do not market
utilities as tools to evade anti-cheat enforcement or bypass account bans.

ADD GAME / PRODUCT PREVIEW IMAGES
1. Put preview images in images/games/ or images/products/.
2. Open products.js and set the image field for each product.
   Example: image: "images/games/valorant.jpg"
3. Supported formats: JPG, PNG and WEBP.
4. The image appears on the game category card, product card and product detail page.
5. Use image files that you own or have permission to use.


VALORANT PRODUCT PAGE
- The Valorant page is populated with the supplied product overview, aimbot target list, ESP details, requirements, access durations, feature cards, guides and FAQ.
- Put your Valorant preview image at images/products/inferno-valorant.jpg (or change the image property in products.js).
- Put your own EXE at downloads/valorant/inferno-valorant.exe. Then set file: "downloads/valorant/inferno-valorant.exe" in the Valorant product entry in products.js.
- Update the version, date, status and release notes only with current information you have verified. The page intentionally does not claim an undetected status.
- The Valorant Spoofer is described as a separate product and is not included in Inferno's feature list.

GAME SLOTS + PREVIEW PICS (restored and upgraded)
- showcase.js / showcase.css: hero preview deck, "Pick your game" slot section
  (auto-rotating spotlight + slot list), "Explore other games" strip on product
  pages, and tilt/glare on cards. Everything reads from products.js, so adding a
  product with an image adds a new slot automatically.
- extras.js / extras.css: hero background picture, loader, scroll progress,
  reveal animations, sort menu, bag, theme switcher, back buttons.
- Images were converted to optimized JPG (about 14 MB down to 1.7 MB).


EASY DOWNLOADS (no code editing)
1. Drag your EXE/ZIP into the matching folder:
     downloads/fortnite/   downloads/valorant/   downloads/rob-run/   downloads/hwid-spoofers/
2. Double-click UPDATE-DOWNLOADS.bat.
   It finds the newest file in each folder and writes downloads.js
   (file link, file name, size and date).
3. Upload the whole folder to your host. Done.
- START-SITE.bat = runs the update and opens a local preview at http://localhost:8000
- Empty folders show "Coming soon" on the product page.

MINECRAFT CLIENTS
- Edit names, bios, "about" text and features in clients.js.
- Drop each client's .jar into downloads/minecraft/<client-id>/ (folders already made),
  then run UPDATE-DOWNLOADS.bat. Empty folders show "Coming soon".

ADMIN PANEL (admin.html) — double-click OPEN-ADMIN.bat
---------------------------------------------------------
Three tabs at the top:
  Minecraft clients  add / rename / write / move / delete sections and clients
  Games              edit Fortnite, Valorant, Rob Run, HWID: text, details,
                     feature dropdowns, version, out of stock, picture
  Site settings      Discord link, top banner, big headline, footer text

Best way: press "Connect site folder" and pick this folder (Chrome / Edge).
Then Save writes clients.js, products.js, downloads.js AND your pictures
straight into the site. No .bat needed after that.

Handy things:
  - Click the coloured dot next to a name to change its status / stock.
  - Hover a name: up / down / eye (hide from site, keeps it) / delete.
  - Drag the dots on the left of a name to move it, even to another section.
  - "Upload picture" puts a GUI screenshot on the card and page.
  - Icon letters + icon colour per client.
  - The box at the top of each client shows if its download file is found.
  - Right panel: "Card" preview or "Full page" preview of the real site
    with your unsaved changes.
  - Ctrl+Z / Ctrl+Y undo/redo, Ctrl+S save. More > backup / restore.

(old notes)
ADMIN PANEL (edit Minecraft clients without touching code)
1. Double-click OPEN-ADMIN.bat (needs Python), or open admin.html in Chrome/Edge.
2. Press "Connect site folder" once and pick this fatal-cheats folder.
3. Add sections, add/rename/reorder/delete clients, write every bio, tag,
   highlight and feature dropdown yourself. The card preview updates live.
4. Press Save (or Ctrl+S). It writes clients.js into the site and makes each
   client's downloads/minecraft/<id>/ folder for you.
   Without "Connect site folder", Save downloads clients.js. Copy it over the old one.
- Unsaved work is kept in the browser if you close the tab by accident.
- Don't upload admin.html / OPEN-ADMIN.bat to your public host. They don't
  change the live site on their own, but visitors don't need to see them.
