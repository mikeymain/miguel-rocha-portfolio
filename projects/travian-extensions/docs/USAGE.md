# Travian Extensions usage

[Project overview](../README.md) · [Installation](#install-in-brave-chrome-or-edge)

## Install in Brave, Chrome, or Edge

1. Download the zip for the extension you want from [Releases](https://github.com/mikeymain/miguel-rocha-portfolio/releases) and extract it. (Or select **Code → Download ZIP** on the repository page; the extensions are under `projects/travian-extensions/extensions`.)
2. Open `brave://extensions`, `chrome://extensions`, or `edge://extensions`.
3. Enable **Developer mode**.
4. Select **Load unpacked**, then choose the extracted extension folder (the one containing `manifest.json`).
5. Repeat for each extension you want to install. Refresh Travian tabs.
6. Pin extensions with toolbar popups. Oasis Finder, TravAlarm, and Travian QoL add controls to their matching pages.

No build step is required. Game features requiring a paid Travian option still require that option.

### Install in Firefox

1. Download and extract the extension.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on** and choose the extension's `manifest.json`.
4. Refresh Travian. Repeat for each extension. Firefox removes temporary add-ons when it exits, so load them again after restarting.

**Domains:** Oasis Finder and TravAlarm target `*.travian.com`. InactiveSearch Map Opener runs on `*.inactivesearch.com` and `*.inactivesearch.it`. Rank Tracker also supports `.org`, `.net`, `.us`, and `.de`. Next Settlement Calc, QoL, and Night Mode support multiple regional domains; see their manifests. World Watch reads `map.sql` from `.com`, `.org`, `.net`, `.us`, and `.de` worlds.

### Updating and keeping your settings

Replace the files in the same installed folder, click **Reload** in the extension manager, and refresh game tabs. Moving or reinstalling an extension can lose saved data. Export Rank Tracker data before changing installations.

## Oasis Finder

<a href="images/oasis-finder.png"><img src="images/oasis-finder.png" alt="Oasis Finder hero view" width="280" /></a>

**Features:** Discovery/Update modes, scan coverage, local oasis database, observation ages, Hero/Troops views, hero-stat fetch, troop counts and smithy levels, optional hero inclusion, troop preview/cap, five troop-loss settings, sort controls, density controls, draggable/collapsible panel, database and error viewers. Native farm-list name sorting groups oases by bonus type, then distance.

Click an unoccupied oasis on the map to see the **Clear** table under its animals: how many of the unit chosen under **Troops → Unit** to send from the panel's selected village so no animals survive, and the predicted losses. It uses the smithy levels, Tournament Square, hero and risk settings from the panel; hover a count to see the reserve animals it includes.

The farm list shows each oasis's bonus badge, saved animal icons and counts, and the age of its last scan beneath the oasis name. Hover over the row for one tooltip listing its animals and the whole oasis's defence: cavalry defence when most of the list's troops are cavalry, otherwise infantry defence. **None** means Oasis Finder has no saved garrison for those coordinates. Run **Update** on the map to refresh known oases. In **Last raid**, an amber eye marks a detected spy and a red crossed eye a failed spy, once the report has appeared in your **Reports** list; a plain report icon marks other reports the game shows without an icon.

Select **Def** in the Target header to see the defence score and sort weakest first. It uses cavalry defence when most of the list's troops are cavalry, otherwise infantry defence. Select it again for strongest first. Oases with no saved animal data use the base score of 10 in either direction. Targets without a score follow scored targets within each enabled-first group. Select a native sort header to return to the game’s ordering.

![Infantry and cavalry defence sort buttons on the farm list](images/oasis-farm-animals.png)

**Usage:**

1. Open the map, select the origin village, and set the radius.
2. Select **Discovery** and pan the map to collect oasis data. Use **Update** to refresh known targets. The coverage meter shows observed areas.
3. In **Hero**, click **Fetch** and check health, Tournament Square level, and map bonus under **Adjust**. In **Troops**, fetch or enter counts and smithy levels; set hero inclusion, **Unit**, and troop cap.
4. Use the slider beside **Sort** to set risk tolerance in **Hero** or loss weight in **Troops**. Choose **Best score**, **Net resources**, **Res / minute**, **Distance**, or **Res / HP**. Net resources includes modeled troop losses.

**Hero risk tolerance.** With **Best score**, targets up to the selected maximum estimated HP loss rank first, ordered by score, so a higher band also includes lower-loss targets. The maximums are **Safe** 7%, **Balanced** 15%, **Aggressive** 30%, and **Reckless** no limit. When spawns are expected before arrival, res, XP, HP and res/HP show a range from the animals seen now to the worst case. Targets outside the band stay in the results if they meet the hero health limit.
5. Check observation age and current garrison before raiding. Coordinates open the map; **Send** opens a prefilled rally-point page. Sending the raid requires confirmation in the game.

**Troop sizing.** With counts entered, they are the budget: **Troops** sends the share of them with the highest net resources, and **Send n** fills that amount. With no counts entered, the count is capped at the village's own total of the selected unit, home and away, which **Fetch Troops** reads from the villages troop overview (Travian Plus), and at **Max troops** when set. Within a cap, **Safe** picks the most profitable count and the other levels the most weighted net per troop; with no cap, every level picks the most weighted net per troop. Some animals may survive (**n left**). The estimate uses effective infantry and cavalry defence, smithy level, one-way march time and any selected hero. Like the hero list, it fights the animals expected at arrival: the observed animals plus the spawn of the single species adding the most defence, from its 5-14 minute x1 guide timer over up to an hour of scan age and the march. Loot credits only the observed animals and deducts troop replacement costs. Targets that cannot make a profit are hidden. When spawns are expected, net resources, units lost, hero HP, XP and res/loss show a range from the animals seen now to the worst case with spawns.

**Troop loss weight.** The slider sets how much each lost troop's cost counts against net: **Safe** ×3, **Balanced** ×2, **Aggressive** ×1.5, **Reckless** ×1. The raid size is the one with the most weighted net per troop sent, never above the troops entered or the max troops; heavier weights send larger raids that lose fewer troops. With troops entered, **Safe** sends the share with the most total net instead. At least one unit must survive, and any expected loss counts as at least one unit. Net always shows the real loot minus troops lost. Troop rows use the hero list's score: resources per minute after troop losses, reduced by hero HP loss and weighted by hero XP. The hero's HP limit remains in **Adjust**.

Unknown-age or incomplete readings are excluded. **Errors** shows scan problems, and **Clear DB** deletes the oasis cache. In **Detail** density, each target shows its garrison, score, hero XP and res/HP.

**View DB** lists every stored oasis:

- Search by coordinates or animal name. Filter by oasis type (Lumber, Clay, Iron or Crop) and by **With animals** or **No animals**.
- **From** sets the origin: one of your villages, or **Coordinate** to enter any `x|y`. **Radius** limits the list to that distance.
- Click a column header to sort by location, distance, type, garrison, resources or last seen. Click again to reverse.
- **Open N** opens the listed oases in background tabs, in the current sort order. It needs a radius, asks first at 10 or more, opens at most 50 per click, and spaces the tabs 0.35–0.75 s apart.

<a href="images/oasis-database.png"><img src="images/oasis-database.png" alt="Oasis Finder database with filters" width="440" /></a>

<a href="images/oasis-troops.png"><img src="images/oasis-troops.png" alt="Oasis Finder troop view" width="280" /></a>

## TravAlarm

<a href="images/travalarm.png"><img src="images/travalarm.png" alt="TravAlarm grouped timer dashboard" width="224" /></a>

**Features:** grouped timers for attacks, hero movements, construction, training, Academy research and Smithy upgrades (named by unit, with the Smithy target level), training rows coloured per building, storage, celebrations, and farm lists; village labels/colors; custom reminders; recurring/daily presets; countdowns; pin/delete controls; draggable/collapsible panel; category sound settings (Farm List alarms flash without sound by default); volume; browser alarms and notifications. Daily alarms display without an emoji, and the dashboard uses grouped lists without ring gauges. Research and upgrade alarms update when the Academy or Smithy page is opened. An **Oasis respawn** countdown runs to the end of the world's starting beginner protection, when oasis animals begin to respawn, with alarms 45 minutes before and at the protection end.

**Usage:**

1. Open Travian and visit the relevant game pages to populate timers. Expand a category to view its alarms.
2. Click **Add** for a custom reminder. Durations: `15` = 15 minutes, `1h` = 1 hour, `1m` = 1 minute, `1s` = 1 second, `1:30` = 1 minute 30 seconds, and `0:45:00` = 45 minutes. `10pm` schedules the next occurrence on your computer's clock.
3. Use **Presets** for reusable reminders. Selecting the same **Farm List** preset again keeps its deadline, even when it is overdue. Click its timer card to restart its current interval; a farm list **Start** with the same interval in Travian QoL restarts it too. A **Start** whose interval has no Farm List card yet adds one, such as `6m Farm List`, so a 6 and a 10 minute list each get their own card. Once overdue, a Farm List card counts on as a negative time. Edit the card to change both the next deadline and the interval used for future repeats. Pin or delete timers with their controls.
4. Set volume, enabled categories and the **All sounds** mute under **Sound Settings**. Allow browser notifications for desktop alerts.
5. Drag the widget by its title bar to move it. The position is saved.
6. Click the TravAlarm icon in the browser toolbar for display settings: panel width, opacity, accent color, start minimized, a color for each category and training building, and reset buttons. Changes apply to open Travian tabs immediately.
7. To pause TravAlarm on one server (for example a test world), click the power button in the widget title bar. The server then shows only **TravAlarm · Ignored**; click **Resume** to turn it back on. TravAlarm starts off this way on a new install and on each server it has not run on before.

Categories keep their fixed order. Within a category, pinned timers come first, then finished ones, then the rest from soonest to latest.

All active alarm countdowns use the same green timer text, including settlers and research. Category colors remain on names and accents.

<a href="images/travalarm-timers.png"><img src="images/travalarm-timers.png" alt="Stable, settlers and research countdowns using identical timer text" width="236" /></a>

Open a training building to show the remaining unit count after its alarm name, for example **Stable 3 units remain**. The count drops as units finish, even after you leave the building page. Open the building again after changing its queue to refresh the count.

Timers depend on available game data. Browser shutdown, computer sleep, expired sessions, and muted audio can affect alerts.

TravAlarm refreshes game data only while its Travian tab is visible (a second monitor works) and the computer has had input in the last 10 minutes. Hidden tabs, an idle computer or a locked screen pause requests; new attacks are picked up when you return.

## InactiveSearch Map Opener

On InactiveSearch, sign in and open an inactive search result page. **Scan** reads every results page, loads each player's InactiveSearch analyse page (once per player per day, cached) and marks every row on the current page: `V 9d · P 14d` is how long the village and the player have gone without a population increase (`≥6d` when the data does not reach back further; drops from attacks never count as activity). Rows already on your InactiveSearch farmlist show **In farmlist**; rows the filters drop are dimmed, with the reason on hover. **Start All Pages** runs the same steps, adds the kept villages that are not on the farmlist yet (successful batches are separated by a 500 ms pause), then opens their Travian map pages. It reuses the last scan when the page and filters are unchanged.

**Filters** (saved): **Exclude my farmlist**, **Exclude Natars**, **Village inactive ≥ d**, **Player inactive ≥ d**, **Account pop** min–max, **Villages** min–max, tribes, and **Alliance** (Any / Only / Exclude / No alliance, with comma-separated tags). They add to InactiveSearch's own form filters. The site hides farmlist villages by default; set its farmlist option to show them to see them marked. **Open in background** controls where the map tabs open; **Stop** cancels the run. **Sort by Population** reorders only the visible results page.

## Travian QoL

In Loot Calculator, badge position **X 0, Y 0** uses the default placement. Adjust either value in pixels.

![Loot Calculator badge position with both axes at zero](images/qol-badge-position.png)

The popup opens on **Build order** the first time. Reopening it restores the last tab you selected by mouse or keyboard.

The **Server** picker in Build order, Farm targets, Oasis history and Loot Calculator follows the open Travian tab, and a choice made in one tab carries to the others. Every picker lists the same servers: each one QoL has saved data for. Only game-world hosts are listed; lobby and website hosts are hidden.

Click the **×** beside a Server picker to remove that server from every list. Its saved data is kept, and it returns when a Travian tab on that server is open.

The **Build order** tab also holds a [starting guide for 4 party farming](starting-guide-4p.md) that ticks steps from the field and building levels the game shows.

<a href="images/qol-settings.png"><img src="images/qol-settings.png" alt="Travian QoL feature controls" width="520" /></a>

Open the toolbar popup or **Options** page. Features are enabled by default and grouped by area; each feature has its own switch, each group has a switch for all its features, and **All on** / **All off** switch everything. Features tagged **Refresh** take effect after reloading the page; the rest apply immediately.

| Feature | Usage |
| --- | --- |
| Farm-list multi-select | Click a checkbox to set an anchor. **Shift-click** changes a range to the opposite of the anchor's checked state; **Ctrl/Cmd-click** toggles a row. Checked rows are highlighted. Clicking outside lists clears selection. Check the resulting selection before sending raids. |
| Open selected farm targets | **Right-click a checked row → Open N selected targets in tabs**. Opens unique map links from that list in background tabs, starting immediately and spacing the remaining tabs 180 ms apart. No raids are sent. Escape, scrolling, or an outside click closes the menu. |
| Farm-list bounty sort | Choose **By bounty**. Orders by last bounty, high to low; choose **By bounty** again for low to high. Distance breaks ties. Persists through list updates until another sort is selected. Click the arrow above the slot state column to list enabled targets first; click it again to turn that off. |
| Farm-list bag fill | Shows the average bag fill of each target's last 20 recorded raids before the bounty sum, in red below 30%. Hover it for each raid's fill. Raids are recorded when the **Farm List** page shows them. Targets with heroes only or unknown units show nothing. |
| Animal kill scraping | Records the animals killed at each oasis target in the past 3 hours, shown in the **Farm targets** settings tab. Each new oasis raid on the **Farm List** page is read from its report. On any game page, an oasis with a raid in the last 30 minutes also has its map tile report list checked every 15–20 minutes, so raids the farm list did not show are read too. Checks start only on a new raid and stop 30 minutes after the last one. Requests go one at a time with random gaps and pause while the tab is hidden. |
| Farm targets (settings) | **Farm targets** tab in QoL settings, grouped by farm list in the game's order. Each list header shows its target count and average bag fill; click it to collapse the list. Rows show each target (villages and oases) with distance, troop carry, last and summed bounty, bag fill over the last 20 recorded raids (red below 30%), raids recorded and, for oases, animals killed in the past 3 hours. Click a column to sort within each list; the default puts the worst bag fill first. **Open oases** on a list header opens that list's active oases on the map in background tabs; **Open all oases** at the top opens every list's. Pick the server at the top; the choice is shared with Build order and Loot Calculator. A list's targets appear once it has been expanded on the **Farm List** page; targets removed from an expanded list are dropped. |
| Oasis history (settings) | **Oasis history** tab in QoL settings. Only the last 10 raids per oasis are shown. The top line shows those raids on the server, with the total animals killed and the count for each species. The top line also shows the resources the hero gets for those kills (rat, spider, snake, bat 160; wild boar, wolf 320; bear, crocodile, tiger 480; elephant 800). Below it is one row per raided oasis, with its raid count, animals killed, species, resources and last raid. Click an oasis to list its raids with the time, kills and resources of each. Reports are kept from the moment this version is installed. |
| Farm-list edit chooser | On the map, a target that is in several farm lists shows one link per list under **Edit farm list**; click one to edit that list's slot. Lists are learned from the **Farm List** page: expand each list once. A note shows how many lists are not loaded yet. |
| Farm-list troops needed | **Troops needed** tab in QoL settings. For each farm list, set **Every (min)**, the minutes between list starts; set the **Tournament Square** level per server at the top. Each enabled slot's round trip uses its slowest unit's speed and the server's troop speed; a slot needs one copy of its troops for each interval its round trip spans. Each list shows the total per unit type, its slot count and the longest round trip. Lists are recorded when expanded on the **Farm List** page. Switch a list off to move it into the collapsed **Off** section. Speeds use the 5/6-tribe server balance. |
| Farm list start timer | After you click **Start** or **Start all**, each list's **Start** button shows the time left until it is due again. The interval is the list's **Every (min)** on the **Troops needed** tab (default 10). **Start all** shows the soonest list. Once due, the time counts on as a negative overdue time. Each start also restarts travAlarm **Farm List** cards whose interval matches the list's, so both show the same time. An interval with no card gets a new one. Lists with every target deactivated show no timer. |
| Adventure distance sort | Open the hero adventure list. Adventures appear nearest first. |
| Auction house | Open the hero auctions (**Buy**, grouped or not, and **Auction overview**). Rows show the price per unit, the average final price of sales with the same amount (with its per-unit price), a chip against those sales (green low, red high), and **Leading** or **Outbid** on your bids. The panel under the list has **Prices** (one row per item and amount seen: average, per unit, p25–p75 range, 24h trend; - until there are sales), **Activity** (weekday × hour heatmap of prices relative to the median, with the cheapest hours to buy and dearest to sell) and **My bids** (won, lost, silver spent, paid vs market). It only learns from auction pages you open; nothing is requested in the background. |
| Auction house: Prices / Activity / My bids | Show or hide each panel tab. With all three off the panel is hidden; the inline chips stay. |
| Village resource grand-total | Adds wood + clay + iron + crop totals beside village names on per-village resource/production statistics. |
| Open unread reports | Click **Open Unread**, left of **Delete all reports**. Opens unread reports from the displayed page in background tabs. |
| Loot Calculator | Select resource text, then **right-click → Calculate Troops Needed**. Choose tribe and carrying unit. Reports also show unit-count badges. Oasis reports show total resources gained and net resources. The combat simulator shows total resources gained. Set default/per-server units in the **Loot Calculator** settings tab. |
| In-game to-do list | Add, edit, reorder, and complete village-specific tasks. Lists are saved locally; the widget can be dragged or collapsed. |
| Skip builder-bonus ads | Mutes video-feature ads you start and moves them to a corner so the page stays usable; links you open meanwhile load in an overlay so the ad keeps playing. Announces when the ad finishes. The ad always plays at normal speed, and the extension never starts an ad on its own. |
| Upgrade target values | On resource fields, **Production change** shows the difference between the two hourly rates in the game's table. On building pages, the feature compares culture points, population and construction time, e.g. **9 → 10 (+1)** for a level 8 Residence, even when more levels are queued. |
| Build order | On the resources page, the resource field with the shortest payback (cost ÷ hourly gain after crop upkeep) glows; only that one field is marked. The **Build order** tab in QoL settings lists the next 12 upgrades with cost and payback for any village whose resources page has been opened; pick that village's up to three oases (owned or planned) set Gold +25% there, and switch on Simulate to level 20 per village. **Nearby** under the oasis slots ranks the free oases within 3 tiles of the village by extra production per hour; hover or open the oasis tiles around the village on the map to record them (**Seen n/48**), then **Use best** refreshes planned slots from the best known free oases, even when all slots are filled. Owned oases stay in place. Any extra planned slots are cleared if there are fewer recommendations, and the plan is kept when there are zero recommendations. Boost buildings (Sawmill to Bakery) and the Hero's Mansion are read when the village centre is opened and can be changed; the plan includes their upgrades and the Mansion levels needed for planned oases. Queued upgrades are counted. |
| Smithy efficiency | On the smithy page each upgrade shows "Level N is efficient from X units (you have Y)": the number of that unit needed for the upgrade to be worth its cost, compared with training more units. The cost includes an even share of that smithy level, split over the units listed. Green once you have enough. Not available for Spartans yet. |
| NPC split | In the NPC merchant dialog, click **NPC split** to show or hide the panel (collapsed by default). Pick a **Target** (one of your tribe's units, a building and level, **Ratio** or a **Mix** of units from any tribe), then **Fill** to set the four boxes so your stock buys the most whole ones (`N × name`). **Leftover** puts the rest in the target's ratio, your current stock ratio (**Keep**) or one resource. **Ratio** splits the whole stock by the ratio you type per resource. Boxes stay within warehouse and granary capacity. You still confirm the trade yourself. |
| NPC calculator | Troop calculator in the NPC merchant dialog and hero resource pulls. See [NPC calculator](#npc-automerchant). Turning it off takes effect after a reload. |
| NPC value locks | Lock buttons next to the NPC dialog inputs; **Distribute remaining** leaves locked values unchanged. |
| Draggable market sliders | Press and drag the marketplace send-resources bars to set an amount. |
| Hero transfer totals | **Needed** and **Selected** totals in the hero resource transfer dialog. Needs **NPC calculator** on. |
| FNPC time | Next to a build or training cost the village cannot pay yet, **FNPC: HH:MM · countdown** shows when an NPC trade makes it affordable. It counts production and storage caps, incoming merchant deliveries and animal kill rewards: the hero resources for animals killed by the active village in the past 3 hours (from **Animal kill scraping**; 160 to 800 per animal), as an hourly rate. Raid bounty is not counted. While an FNPC time is shown, the active village's marketplace is re-read in the background at most once every 5 minutes. |
| Village name list | On the rally point, clicking the village field opens a dropdown of your other villages (full names and coordinates). Typing filters it; pick one to fill the field. |
| Map opens at zoom 3 | The navigation Map button opens the map at zoom level 3. |
| Resource full-at time | Resource bar tooltips show the clock time next to **Full in** / **Empty in**, e.g. **Full in: 3:54:46 (at 18:42)**. With trade routes recorded, the countdown uses net production after routes (the resources page table value); **never** when routes take all production. |
| Trade routes in production table | Open **Marketplace → Trade routes** in each village and expand each route group once; collapsed groups keep their last recorded totals. The resources page **Production per hour** values then show net production after routes (incoming minus outgoing); hover a value to see the game's production and the trade-route change. Revisit the tab after changing routes. On the **Production overview** (`/production`) a **Time to fill** row under the total shows how long an empty warehouse or granary takes to fill at that production plus the trade-route balance, or **Never** when it is not growing. |
| Counter-attack calculator | In **Counter-attack**, enter coordinates, troop/server speeds, bonuses, and the arrival time (or the countdown in **Arrives in**) to calculate return/interception times. **Land after (s)** lands the counter that many seconds after the attacking army is home. With your villages captured from the game sidebar, a table lists the launch time from each village; select a row to use it as the interceptor. |

<a href="images/qol-build-order.png"><img src="images/qol-build-order.png" alt="Build order tab in Travian QoL settings" width="520" /></a>

<a href="images/farm-selection.png"><img src="images/farm-selection.png" alt="Right-click menu for selected farm-list targets" width="420" /></a>

The farm-list screenshot uses a sample table with the extension's selection highlight and menu.

## Rank Tracker

<a href="images/rank-tracker.png"><img src="images/rank-tracker.png" alt="Rank Tracker current statistics" width="520" /></a>

**Features:** weekly Top 10 and general rankings; population, production, CP, attack/defense, raid/PvE statistics; average rank (all General ranks plus weekly PvE and Robbers) with percentile tier; table and average-rank comparisons over 1h, 3h, 1d and 7d; history graphs with raw data or 1h–1w interval averages, absolute values/per-hour rates, metric sections, saved groups, zoom, quick ranges (3h–1w), and point comparisons; header chips for total players, your playtime and time since server start; multiple servers; JSON export/import.

**Usage:**

1. Open a logged-in Travian tab and click the extension icon to register the server and collect statistics.
2. Use **Now** for rankings and changes. Expand **Prod / Hour** for Fields + raiding, Raids, and **Raids (no animals)**. The raid rates use the trailing hour; the no-animals row excludes 160 resources per animal killed. The status in the top bar shows the last update. Background collection runs approximately every 30 minutes while the browser and session are available. Weekly tables refresh when the popup is opened; the Weekly header shows when they were observed. Cached weekly values are not recorded as new history.
3. In **Graph**, use **Time Interval** to set how much history is visible and **Average Over** to group readings. Open **Filters → Overview → Average rank** to plot the overall rank from **Now**. The starting **Ranks** group includes general ranks plus weekly PvE and Robbers. Under **Production**, select **Fields** for field production, **Fields + raiding** for combined hourly income, or **Raiding** and **Raiding (no animals)** for the raid breakdown. Drag across the chart to compare two points. Scroll to zoom (Shift + scroll pans), or choose a range under **Time Interval**. Click the active range again to show all history. The comparison shows the change and time-weighted average plotted value across the selected range. **None/Raw** keeps individual readings. **1h**–**1w** average the readings in each period. **Per hour** shows the average gain per hour in each period, with a trailing 3-hour window for ungrouped raid and PvE gains. **Save group** stores the visible metrics; **Clear** hides all. Weekly statistics reset; value changes and hourly rates bridge observed resets rather than reporting the old total as a loss. Gains during missing observations cannot be recovered.
4. Use the export icon (arrow down) to save data. The import icon (arrow up) restores a backup and asks before deleting data the backup does not contain; export existing data before importing. The star icon lists the rank tiers.

For expired sessions, log in and reopen the popup. Missing observations cannot be reconstructed.

<a href="images/rank-history.png"><img src="images/rank-history.png" alt="Rank Tracker 5.1.13 history graph" width="520" /></a>

<a href="images/rank-compare.png"><img src="images/rank-compare.png" alt="Drag comparison showing the average across the selected range, using synthetic preview data" width="520" /></a>

## Next Settlement Calc

<a href="images/cp-planner.png"><img src="images/cp-planner.png" alt="Next Settlement Calc forecast and celebration controls" width="300" /></a>

**Features:** measured CP totals/production, settlement targets and ETA, per-village Town Hall levels, small/large celebration plans, cooldowns, repeated celebration queues, passive-growth projection, baseline forecast, readiness alarm/mute, total time from your account start and the server start to the ETA, ETA history chart (one chart per CP target, from the previous threshold to this one; 24h/48h/72h/7d/All ranges, ETA or CP/d series, baseline/growth overlays, trend, version markers, drag-to-compare), refresh, and forecast-log export.

**Usage:**

1. Open a logged-in game tab and **Next Settlement Calc**. It uses the active tab's server (otherwise the last one viewed). Select the settlement target; click **Refresh** for current data.
2. Check village production and Town Hall levels. Select planned small/large celebrations. Selecting both models small-then-large with cooldowns.
3. Compare the planned ETA with the baseline. You must supply resources and start the planned parties yourself. A running celebration's CP was paid at its start and is not counted again at completion.
4. Passive-growth estimates require observations spanning at least 12 hours. The readiness alarm uses observed/passive CP and plays its sound even with no game tab open; click the notification to dismiss it. Settling also requires settlers and a free expansion slot.

Click the chart button to show how the planned ETA for the selected target changed across logged forecasts. Choose a range (8h, 24h, 7d, 30d or All) and the **ETA** or **CP/d** series; toggle the **No parties** and **Parties + growth** overlays; the main line is the ETA **With parties**. Hover to read values along the line. Drag across the chart to show the change and time between two samples; click to clear it. The trend line and per-day trend appear with at least three samples over six hours. Dotted vertical lines mark extension version changes. Outliers, such as the very late ETAs logged right after a server start, are pinned to the chart edge and the axis label shows ≥ or ≤; hover them for the real value. Scroll over the chart to zoom in on a time span, Shift+scroll to pan, and double-click or **Reset zoom** to go back. The expand button opens the chart in its own resizable window.

Refreshes when you open the popup or click **Refresh**; there are no background requests. The account start is read once from the oldest system message in your inbox. Failed refreshes retain the last snapshot. Export the forecast log when reporting an incorrect ETA.

<a id="npc-automerchant"></a>

## NPC calculator (Travian QoL)

Part of Travian QoL since 1.9.0; the standalone Travian NPC Calculator extension is retired. Remove it after installing QoL 1.9.0.

<a href="images/npc-calculator.png"><img src="images/npc-calculator.png" alt="NPC troop calculator panel" width="320" /></a>

**Features:** troop resource calculator, tribe/ruleset detection and overrides, unit costs, theoretical maximum count from the NPC pool, build amount, resource totals/copy buttons, per-resource deficits, saved/movable indicator, and hero-transfer assistance.

**Usage:**

1. In a training building, click the troop's **NPC exchange** control to open the calculator with that troop selected. A generic NPC dialog may lack the required troop context.
2. Check the tribe and ruleset: **3 Tribes Classic**, **5 Tribe**, or **6 Tribe Rebalanced**.
3. Enter **Build amount** or click **Max**. Max assumes an optimal NPC split of the total resource pool; actual recruitment also depends on stock distribution and queue conditions.
4. **Pull from Hero** normally opens the game's transfer dialog with target amounts. When a target is available, each required amount appears in amber parentheses. In night mode, projected stock turns muted green when it meets or exceeds that resource's target. In the light theme, projected stock uses the dialog’s neutral text color. Check amounts and destination before confirming.
5. If the native dialog is unavailable, **Pull from Hero** can navigate to hero inventory, fill the amounts, and submit the transfer automatically. A pull that doesn't reach the inventory within 30 seconds is dropped.
6. **FNPC** times are the QoL **FNPC time** feature; see [Travian QoL](#travian-qol).

<a id="night-mode"></a>

## Travian Dark Mode

<a href="images/night-mode.png"><img src="images/night-mode.png" alt="Dark Mode and nighttime artwork toggles, button-color picker, and favorites" width="224" /></a>

**Features:** dark theme, night-time village and resource field assets, button-color picker/hex input, live preview, up to 12 saved favorites, and native button-color reset. The dark theme and night-time assets are enabled by default.

**Usage:**

1. Refresh Travian after installing. Toggle the theme from the toolbar popup.
2. Use **Nighttime village and field art** to switch the artwork while keeping the dark theme active.
3. Select a button color with the picker or hex field.
4. Click **+** to save a favorite; click a swatch to apply it or its delete control to remove it.
5. **Reset to default** restores native button colors.

## World Watch

<a href="images/world-watch.png"><img src="images/world-watch.png" alt="World Watch map with spawns and alliances" width="520" /></a>

**Features:** watch list of game worlds; hourly read-only fetch of each world's public `map.sql` (no login, no cookies); a snapshot is saved only when the dump changed (about once a day), 30 per world; dashboard with sign-up growth, spawn ring per quadrant, population gains per account with a 99th-percentile flag and radius filter, alliance centres, and a Travian-style map of new spawns and alliances; CSV export of every table.

**Usage:**

1. Click the extension icon on a Travian world tab to prefill its host, or enter a host such as `ts4.x1.arabics.travian.com` manually. Select **Add** to start the first fetch.
2. Set the check interval in minutes (15–1440, default 60). **Fetch now** checks every world immediately. **No map data yet** means Travian returned an empty download. Any saved snapshots are kept.
3. Select **Dashboard**. Pick the world, a **Snapshot** and a **Compare with** snapshot. Open any game page in that world once and **Your village** lists your villages; the selected one fills **Point (x|y)** and **Centre (x|y)**, and the map rings your villages blue. You can still type other coordinates.
4. **Growth** lists sign-ups (highest account id) per snapshot. **Spawn ring** shows, per quadrant, the distance range of the newest accounts' first villages; change **Newest accounts** to widen the sample.
5. **Gold suspects** ranks accounts by population gain between the two snapshots. Enter a point (`x|y`) and a radius to limit the list to accounts with a village nearby. Highlighted rows are above the 99th percentile; check **Δ villages**, because a new or conquered village also raises population.
6. **Map** opens at 100 % (60 px per field, as in game) on the newest spawn. Yellow villages are the newest accounts; the yellow band is their distance from 0|0. Coloured villages and labels are the top 10 alliances. Drag to pan, use the wheel or **+**/**−** to zoom down to the whole world, and enter **Centre (x|y)** to jump. The map wraps in both directions at every zoom level. Lines mark the seams. Tick **Top 10** or **Top 100** to ring the largest accounts by population; Top 10 are labelled and listed in the legend. Tick **Top 10 Robbers** or **Top 10 PvE** to ring the villages of the players on the latest captured weekly list (see step 8); the legend lists their rank, points and location. Hover a village for its owner and weekly rank.
7. **15c Finder** ranks saved 15c tiles by the crop bonus of the best three observed oases in the centered 7 × 7 area. Open the game map at 100% zoom and pan normally, or open the World Watch popup and use **Map grid scan** to visit an area around a centre. Hover or open tile details to save individual matches. The **Map** tab marks saved tiles with teal diamonds. Hover a diamond for the potential, how much was free when seen, and the number of nearby tiles checked. Click a diamond to open its game-map tile; Ctrl-click or middle-click opens it in a background tab. Confirm availability in-game. Collection is disabled on Europe 1.
8. **Top 10** keeps the weekly Robbers, PvE, PvP and Defenders lists. Open **Statistics → Player(s) → Top 10** in the game to save the current lists; each visit adds to the history. Pick a list to see each player's ranks, weekly points, gain since the previous capture and tracked total, a chart of points over time, and a map of the listed players' villages from the selected snapshot. Collection is disabled on Europe 1. See the [World Watch guide](../extensions/WorldWatch/README.md#top-10-history).
9. **CSV** downloads the visible table.

Snapshot times are when the extension first saw new content, not when Travian generated the dump. Removing a world deletes its snapshots.

## Data and permissions

Preferences, timers, histories, and caches use extension storage. Some helpers use page local/session storage for context and transfer state. QoL feature toggles use browser sync storage when available.

Statistics tools use your existing game session. World Watch downloads public snapshots without cookies and stores them in the extension's IndexedDB. It reads your village list and terrain from the game tab, and its optional scanner navigates that tab using your existing session. InactiveSearch Map Opener uses your signed-in InactiveSearch session to read player analyse pages and add unlisted search results to its farmlist, then opens Travian map tabs. It keeps its filters, a per-day player cache and a 30-day village population history in extension storage. Some tools open tabs, show notifications, or prepare resource transfers. Inspect each manifest for permissions. Oasis Finder answers read-only requests for its stored oasis coordinates and scan results from one other extension, identified by ID under `externally_connectable` in its manifest. That ID belongs to an unpublished companion extension (Farm List Pro); websites and other extensions cannot connect. Delete the `externally_connectable` block to turn this off. TravAlarm reads the public game world calendar at `lobby.legends.travian.com` to get the world start date for the oasis respawn countdown. Styles can load Google Fonts and a Travian-hosted button asset. No project-operated account or analytics service is included.

## Troubleshooting

- **No interface:** check domain support, extension enablement, and the loaded folder. Refresh the game page.
- **Stale data:** log into the correct world, reopen the popup, and check refresh status.
- **Conflicts:** disable the overlapping extension or QoL feature, then refresh.
- **Update errors:** reload the extension and game tabs. Copy errors from the extension manager.

Discord: **`luckimikey`**, or [open a GitHub issue](https://github.com/mikeymain/miguel-rocha-portfolio/issues/new/choose). Include extension/browser versions, server domain, reproduction steps, expected/actual behavior, and screenshots or errors. Remove private details; do not share passwords, cookies, or session tokens.

For development, edit files in the relevant extension folder, reload the extension, and refresh its game page.

## Copyright

Copyright © 2026 luckimikey. All rights reserved for original contributions to this repository.

Third-party code and assets retain their existing ownership and license terms.

## Credits

Travian and game artwork belong to their respective owners. Rank Tracker includes Chart.js with its license notice. QoL's ad helper credits DUDSS in its source.
