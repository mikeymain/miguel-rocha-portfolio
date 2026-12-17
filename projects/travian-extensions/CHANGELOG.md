# Changelog

## Travian QoL 1.9.34 — 2026-12-17

- Farm list shift-click ticks the range even when the previous click was on a row's text rather than its checkbox. The range now takes the state the shift-clicked box toggles to.

## Travian QoL 1.9.33 — 2026-12-17

- Farm list shift-click selects again: tick a target, then shift-click another to tick every target between them. Shift- and Ctrl-clicks directly on a checkbox now stick.

## TravAlarm 4.00 — 2026-12-17

- Farm List alarms play a sound again when due. Installs muted by 3.98 are unmuted once. Clicking a ringing Farm List card silences it without restarting the timer.

## TravAlarm 3.99 and Travian QoL 1.9.32 — 2026-12-17

- A farm list **Start** whose **Every (min)** interval has no travAlarm Farm List card yet adds one for that server (for example `6m Farm List`). A 6 and a 10 minute list each keep their own card; later starts restart it.

## Oasis Finder 70.88 — 2026-12-17

- Data of servers whose map has not been opened for 30 days is deleted automatically, so old servers no longer fill storage.

## TravAlarm 3.98 — 2026-12-17

- Farm List alarms still flash when due but no longer play a sound. Existing installs are muted once; turn the sound back on with the **Farm List** switch in the sound settings.

## Travian QoL 1.9.31 — 2026-12-17

- Troops needed: new **All targets** switch counts deactivated targets too, not just active ones.

## TravAlarm 3.97 — 2026-12-17

- A finished alarm now counts up as a negative overdue time (for example `-1:05`) instead of showing DONE, on its card and in the collapsed section header.

## Travian QoL 1.9.30 — 2026-12-17

- Fix: **Open Unread** no longer appears on a single report page. It shows only on the report list, next to Delete all reports.

## Oasis Finder 70.87 — 2026-12-17

- Farm list: animals update again. Storage was full at the browser's 10 MB limit, mostly map coverage, so every scan save failed without notice. The extension now has unlimited storage, and a failed save is logged to the console.

## InactiveSearch Map Opener 5.2.0 — 2026-12-17

- Each result shows how long the village and its player have gone without a population increase, from InactiveSearch's player pages plus a local 30-day village history.
- Villages already on your InactiveSearch farmlist are marked and, with **Exclude my farmlist** (on by default), are no longer opened.
- New filters: Natars, minimum village/player inactive days, account population, village count, tribes, and alliance (only, exclude, or no alliance). Filtered rows are neither added nor opened.
- New **Scan** button previews the result without adding or opening anything.

## Oasis Finder 70.86 — 2026-12-17

- Farm list: animals seen on the map reach the farm list again. The map's first view on load was missed, and scans made shortly before leaving the map were not saved.

## Travian QoL 1.9.29 — 2026-12-17

- Fix: ticking some targets and pressing **Start** sent the whole list. With only some targets ticked, the game now sends just those; the sorted raid order applies when every active target is ticked.

## Oasis Finder 70.85 — 2026-12-17

- Farm list: opening an oasis on the map now updates its animals and age on the farm list. The map reuses cached tiles while panning, so the counts it showed could stay old.

## Travian QoL 1.9.28 — 2026-12-17

- Farm list: Start buttons showing a timer have one fixed width, so their left edges line up whatever the target count.

## Oasis Finder 70.84 — 2026-12-17

- Farm list: distance and troops values are right-aligned under their headers, the same as population.

## Oasis Finder 70.83 — 2026-12-16

- Farm list: smaller gaps between the coordinates, distance, troops, last raid and menu columns. Distance is left-aligned; the freed width goes to the target name.

## Travian QoL 1.9.25–1.9.27 — 2026-12-16

- New toggles: **Auction house: Prices**, **Activity** and **My bids** show or hide each panel tab.
- New toggles: **NPC value locks**, **Draggable market sliders** and **Hero transfer totals**. Value locks and slider dragging used to run whatever the settings said; Hero transfer totals also needs **NPC calculator** on.
- **Open Unread** sits left of **Delete all reports** without stretching it or moving it to a second row, and appears as the reports page loads.

## Oasis Finder 70.82 — 2026-12-16

- Fix: on the farm list, oasis names such as **Unoccupied oasis** no longer wrap onto a clipped second line. The name stays on one line next to its coordinates and ends in an ellipsis when it does not fit.

## travAlarm 3.96 — 2026-12-16

- Clicking a **Farm List** card in the alarm list no longer restarts its timer. A click only silences a fired alarm. Farm list timers restart from the farm list **Start** buttons.

## Oasis Finder 70.81 — 2026-12-16

- Fix: on the farm list, an oasis name's coordinates no longer wrap onto the bonus badge. Name and coordinates stay on one line; what does not fit is clipped.
- Reverts the 70.78 bonus icon change, which did not fix this.

## Travian QoL 1.9.24 and travAlarm 3.95 — 2026-12-16

- Farm list **Start** / **Start all** also restarts travAlarm **Farm List** cards with the same interval, so the button and sidebar timers match.
- Overdue farm list timers count on as a negative time (for example **-0:12**) on the Start buttons and the sidebar card.

## Travian Dark Mode 2.7.19 — 2026-12-16

- Alliance bonuses: the bonus picker buttons and their round icon frames are dark; the selected bonus has a green edge.
- Bonus icons no longer show a white fill.
- Your own row below the top 5 contributors is dark instead of light grey.

## Oasis Finder 70.80 — 2026-12-16

- Farm list **Last raid** shows an amber eye for a spy that was detected and a red crossed eye for a failed spy. The game has no icon for these. The type is learned when the report shows in the **Reports** list, with no extra requests.

## Oasis Finder 70.79 — 2026-12-16

- Farm list **Last raid** shows a neutral report icon when the game gives a report no icon.

## TravAlarm 3.94 — 2026-12-16

- The widget casts a smaller, lighter shadow.

## Travian QoL 1.9.23 — 2026-12-16

- **Open Unread** on the reports page now sits directly left of **Delete all reports**. Delete all reports keeps its position.

## Travian Dark Mode 2.7.18 — 2026-12-16

- Icon filter buttons (report type filters) are dark instead of bright green and yellow. Active filters have a green edge.

## Travian Dark Mode 2.7.17 — 2026-12-16

- The rally point **Combat Simulator** / **Travel simulator** tabs are dark with gold text, instead of white and green.

## Travian QoL 1.9.22 — 2026-12-16

- Fix: combat simulator **Clear all** empties troop counts only. Smithy levels stay.

## Travian QoL 1.9.21 — 2026-12-16

- New **Combat simulator Clear all**: a **Clear all** button next to **Play as defender** in the rally point combat simulator empties every unit count, attacker and defender. Hero, buildings and village stay as they are.

## Oasis Finder 70.78 — 2026-12-16

- Fix: on the farm list, the oasis bonus icon no longer covers its percentage.
- The troops and Last raid columns sit a few px further right.

## Travian QoL 1.9.19 — 2026-12-16

- Fix: farm list Start timers stay hidden while the game is sending and appear once it finishes. They no longer show below the buttons.

## inactive Opener 5.1.10 — 2026-12-16

- Add to farm list: the requests in each batch now start 100 ms apart.

## Oasis Finder 70.77 — 2026-12-16

- The map panel, farm list oasis details and expected hero health on reports start as soon as the page's HTML is ready, instead of after the whole page has loaded.

## inactive Opener 5.1.9 — 2026-12-16

- The panel and the filter fix start as soon as the page's HTML is ready, instead of after the whole page has loaded.

## Travian QoL 1.9.18 — 2026-12-16

- New **Farm list start timer**: after **Start** or **Start all**, each list's Start button shows the time left until it is due again, using its **Every (min)** from the Troops needed tab (default 10). Start all shows the soonest list. Deactivated lists show no timer. Buttons keep their game size.

## TravAlarm 3.93 — 2026-12-16

- The farm list Start timers moved to Travian QoL. Farm list Start clicks no longer restart Farm List alarms.

## Next Settlement Calc 2.6.34 — 2026-12-16

- Totals for village 3 and later targets show days, hours and minutes. The first target stays in hours and minutes.

## Oasis Finder 70.76 — 2026-12-16

- Send links fill the rally point troop amounts as soon as the form appears, instead of after the whole page has loaded.

## Next Settlement Calc 2.6.33 — 2026-12-16

- New alarm sound: a three-note chime. It plays, waits 6 seconds, then plays again until the alarm stops.
- **Total since you joined** and **Total since server start** follow the selected target. A target you already reached shows how long it took to reach it.
- The account start date also comes from the beginner protection countdown when the game shows one (needs the `scripting` permission).

## TravAlarm 3.92 — 2026-12-16

- TravAlarm starts off on a new install and on each server it has not run on before. Click **Resume** on the **TravAlarm · Ignored** pill to turn it on. Servers that already have alarms stay on after the update.
- Hero attacks and raids on villages show **Attacking <village>** instead of **Going to Oasis**.
- Farm list Start countdowns are visible above the game's button face.

## Travian QoL 1.9.17 — 2026-12-16

- Fix: farm list **Start** sends only the ticked targets again, not the whole list. With nothing ticked, the game handles the click.

## Travian QoL 1.9.16 — 2026-12-16

- Reports with your hero: Hero health now subtracts your hero's armor damage reduction, read from the hero API like Oasis Finder does (at most once per 10 minutes per server).

## Oasis Finder 70.76 — 2026-12-16

- Database type filter shows only oases whose every bonus is that resource. Crop no longer lists lumber, clay or iron + crop oases.

## Travian QoL 1.9.15 — 2026-12-16

- Reports: attacks and raids on players with your hero show **Hero XP** (the defender's supply lost) and **Hero health** lost in the statistics table, as oasis reports already did.

## Travian QoL 1.9.14 — 2026-12-16

- Troops needed: lists are grouped under their village's Total card.

## Travian QoL 1.9.13 — 2026-12-16

- Troops needed: one **Total** card per sending village. Open the Farm List page once so each list records its village.

## Travian QoL 1.9.12 — 2026-12-16

- Troops needed: a **Total** card at the top sums the units of every list that is switched on.

## Oasis Finder 70.75 — 2026-12-16

- Settings no longer reset while typing or clicking the steppers quickly. A control with no choice yet keeps its stored value.
- Fetch Troops rejects a page served for another village, keeps villages with the same name apart, and clears the counts when switching village.
- Database view: new **Occupied** state filter. Oases seen owned by a player are recorded on the map and removed when seen free again.
- Units needed: with the hero on Safe, hero + 1 unit is offered when it is the smallest profitable send.
- Spawn forecast uses the next stronger animal that oasis type usually spawns, not only the strongest one seen.
- Units needed sizes go by loss percentage only. The box now updates when the hero mount, hero map tier or oasis type changes, so it no longer shifts after moving the risk slider.

## Travian QoL 1.9.11 — 2026-12-16

- Farm list bag fill: the average tooltip shows once. Raids where every unit died are left out of the average.

## Travian QoL 1.9.9 — 2026-12-16

- Settings: Raid order follows sort, Farm list troops needed, Auction house, NPC calculator and FNPC time now have on/off switches.

## Oasis Finder 70.74 — 2026-12-16

- Panel settings (radius, search mode, sort, risk and the rest) no longer reset. A map tab no longer saves before it has loaded the stored settings, and a change made in one map tab now updates the other open map tabs, so an older tab cannot write its values back.

## Travian QoL 1.9.8 — 2026-12-16

- NPC split: when collapsed, the **NPC split** button now sits in the row of the game's **Distribute remaining resources** button, on the left. The 1.9.7 fix measured the dialog while it was still opening and missed.

## Oasis Finder 70.73 — 2026-12-16

- **Max troops** in the Troops tab is now kept after a page reload instead of returning to 0.

## Travian QoL 1.9.7 — 2026-12-16

- NPC split: when collapsed, the **NPC split** button sits level with the game's **Distribute remaining resources** button instead of above it.

## Oasis Finder 70.72 — 2026-12-16

- Oasis battle reports where the hero attacked show the HP loss the panel expected at **Send** next to the hero health row (for example "−12% · expected −8 to 10%").

## Travian Dark Mode 2.7.16 — 2026-12-16

- Player profile: Details and Ranks table has dark cells again.

## Rank Tracker 5.1.29 — 2026-12-16

- Prod so Far → Bounty keeps its total, but its 1h, 3h, 1d and 7d columns now show the average raid income per hour over that period (for example "1,000/h") instead of the bounty gained.

## TravAlarm 3.91 — 2026-12-16

- Clicking **Start** or **Start all** on the Farm List page restarts this server's Farm List timers. No need to click the timer card.
- While a list is not due, its **Start** button shows the time left instead of its label. **Start all** shows the Farm List timer.
- Fix: the countdown is drawn above the game's button face, so it is visible.

## Travian QoL 1.9.5 — 2026-12-16

- FNPC time: animal kill rewards use each species' reward (160 to 800 per animal, as in Oasis history) instead of 160 for every animal.

## Travian QoL 1.9.4 — 2026-12-16

- Oasis history: the Bag fill column is now Resources, the hero resources for the animals killed (160 to 800 per animal). The top line shows the total.

## Travian QoL 1.9.3 — 2026-12-16

- Oasis history: the Raids column and total show every stored raid. Animals and bag fill still cover the last 10 raids.

## Travian QoL 1.9.0 — 2026-12-15

- The Travian NPC Calculator is now part of Travian QoL as **NPC calculator** (Resources group). The standalone extension is retired: remove it after updating QoL. Its saved tribe cache is rebuilt.
- FNPC moved with it as **FNPC time**. It no longer counts raid bounty or reads the rally point: it counts production, incoming merchants and animal kill rewards (animals killed by the active village in the past 3 hours × 160, per hour).
- Animal kill scraping records the attacking village of each oasis report. Kills read before 1.9.0 are not counted in FNPC.

## Best Oasis Finder 70.71 — 2026-12-15

- Hero **Send** sets the hero and unit amounts again for 10 seconds when the rally point form clears them. Amounts you type are left alone.

## Travian Dark Mode 2.7.15 — 2026-12-15

- Player profile: village table uses dark rows and light text again.

## Travian QoL 1.8.59 — 2026-12-15

- Map button: opens the map at zoom level 3.

## Travian QoL 1.8.58 — 2026-12-15

- Village name list: no longer added on the marketplace, where the game has its own autocomplete. Picking a village there takes one click again.

## Travian QoL 1.8.57 — 2026-12-15

- Oasis history: removed the List column.

## Travian QoL 1.8.56 — 2026-12-15

- Oasis history: shows only the last 10 raids per oasis. Totals, species, raid count and bag fill count those 10 raids.

## Travian Dark Mode 2.7.14 — 2026-12-15

- Alliance bonuses: disabled Contribute x3 also lightens on hover, the same as when a category is selected.

## Travian Dark Mode 2.7.13 — 2026-12-15

- Alliance bonuses: Contribute and Contribute x3 always look active (gold and purple), even when disabled.

## Travian Dark Mode 2.7.12 — 2026-12-15

- Disabled green buttons (for example Contribute in alliance bonuses) use a muted dark-theme colour and no longer light up on hover.

## Travian QoL 1.8.55 — 2026-12-15

- Raid fill averages the last 25 raids per target (was 20).

## Travian Dark Mode 2.7.11 — 2026-12-15

- Statistics: your own highlighted row in the alliance ranking is readable (dark row colour instead of the game's light green).

## Travian Dark Mode 2.7.10 — 2026-12-15

- Palace and residence Loyalty tab: the **village** column header is readable (light text on the header colour).

## Best Oasis Finder 70.70 — 2026-12-10

- Hero **Send** fills the hero on the rally point when its field renders or enables after the unit fields.

## Travian QoL 1.8.54 — 2026-12-10

- Start all farm lists sends every list's raids in the bag % / bounty sort order, like the single-list Start button. If a startable list is collapsed, the game sends natively.

## Best Oasis Finder 70.69 — 2026-12-09

- Troops risk label shortened to the level name and loss weight (for example `Reckless ×1`) so it no longer clips.

## Travian QoL 1.8.53 — 2026-12-09

- NPC split panel starts collapsed; a toggle button in the NPC dialog shows or hides it.

## Travian QoL 1.8.52 — 2026-12-09

- Auction prices are grouped by weapons, helmet, chest, boots, offhand and consumables.

## Travian QoL 1.8.49 — 2026-12-09

- Farm list **Start** now sends raids in the displayed order (bag %, bounty or enabled-first sort). The first Start after updating goes out in the game's order while the extension learns the request; every later Start follows the sort.

## Best Oasis Finder 70.68 — 2026-12-09

- Units needed and the single-unit troop list are capped at the village's own total of the unit, home and away. **Fetch Troops** reads it from the villages troop overview (Travian Plus). **Max troops** still lowers the cap.

## Best Oasis Finder 70.67 — 2026-12-09

- Troops: the slider is now a loss weight (Safe ×3, Balanced ×2, Aggressive ×1.5, Reckless ×1) instead of a loss limit. Raids are sized for the most weighted net per troop sent, so lighter weights send smaller raids.
- With troops entered, Safe keeps sending the share with the most total net.

## Best Oasis Finder 70.66 — 2026-12-09

- Troop loss limits are now Safe 1%, Balanced 2.5%, Aggressive 5%, Reckless 10%.

## Best Oasis Finder 70.65 — 2026-12-09

- Troops with no budget: the count is the one with the most net resources per troop, never below the smallest raid within the loss limit. Reckless no longer hides every target.
- When no target is profitable, the list says so instead of staying empty.

## Best Oasis Finder 70.64 — 2026-12-09

- Ranges read "23 to 25" instead of using a dash.

## Best Oasis Finder 70.63 — 2026-12-09

- Troops: entered counts are a budget; each target sends the share with the highest net resources, and **Send n** fills that amount.
- With **Max troops** set and no counts entered, the count is the most profitable size up to that cap; with no cap, the smallest raid within the loss limit.
- Targets that cannot make a profit are hidden; the map dialog shows **Not profitable** instead of a negative net.

## Best Oasis Finder 70.62 — 2026-12-09

- Troops: **Units** (unit choice, max troops and unit counts) collapses; the open state is remembered.
- Ranges with a negative end use a spaced dash (-8,095 – -1,235).

## Travian QoL 1.8.48 — 2026-12-09

- **Raid fill** averages only the last 20 raids per target, so recent loot counts. The tooltip shows how many raids the average uses.

## Best Oasis Finder 70.61 — 2026-12-09

- Troop loss limit always accepts 1 lost unit of each type sent, so small raids are no longer inflated to keep the share under the limit. At least one unit must survive.

## Best Oasis Finder 70.60 — 2026-12-09

- Troop losses: any fractional expected loss counts as at least 1 unit of that type (0.3 lost shows as 1).

## Best Oasis Finder 70.59 — 2026-12-09

- Risk slider has 4 steps: **Safe**, **Balanced**, **Aggressive**, **Reckless**.
- Troops: the slider sets the largest share of troops lost (2.5%, 5%, 10%, 20%). The count is the smallest raid within that limit; some animals may survive (**n left**). Higher tolerance sends fewer troops, and including the hero lowers the count.
- Troop score uses the hero list formula, with resources net of troops lost.
- Troop rows show the same now-to-worst-case ranges as hero rows for net resources, units lost, hero HP, XP and res/loss.

## Travian QoL 1.8.47 — 2026-12-09

- **Village name list** leaves out the village you are in.

## Travian QoL 1.8.46 — 2026-12-09

- **Village name list** replaces the preview box: the rally point village field gets the browser's own dropdown with your village names and coordinates.

## Travian QoL 1.8.45 — 2026-12-09

- **Village name preview** lists your villages with coordinates when you click the rally point village field. Typing filters the list; click a village to fill the field.

## Travian QoL 1.8.44 — 2026-12-09

- Counter-attack arrival and oasis history dates show day/month.

## Next Settlement Calc 2.6.32 — 2026-12-09

- ETA history and target dates show day before month.

## travAlarm 3.90 — 2026-12-09

- Beginner protection end date shows day before month.

## Travian Rank Tracker 5.1.28 — 2026-12-09

- Weekly data timestamp shows day/month.

## WorldWatch 1.14.1 — 2026-12-09

- Top 10 capture and last-seen times show day/month.

## Travian QoL 1.8.43 — 2026-12-09

- **Village name preview** finds the rally point village field by its X/Y neighbours or its "Village" label, so it works on pages where the field has a different name.

## Travian QoL 1.8.42 — 2026-12-09

- New **Village name preview** (Tools): while the rally point village field has focus, the full village name shows under it.

## Best Oasis Finder 70.58 — 2026-12-09

- Fix: **Send** prefill did nothing because Travian redirects the rally point link to `/building?id=16`. The rally page is now recognised by its troop fields, waits for them to render, and uses the latest Send (within 2 minutes) when the redirect drops the target.

## Best Oasis Finder 70.57 — 2026-12-08

- Hero rows show a range for res, XP, HP and res/hp when animals are expected to spawn before arrival: the animals seen now at one end, the worst case with spawns at the other. Score, sorting and the HP limit use the worst case.

## Best Oasis Finder 70.56 — 2026-12-08

- **add 1 unit** applies only to the hero list. Troops tab **Send** fills exactly the troops it calculated, plus the hero when ticked.

## Best Oasis Finder 70.55 — 2026-12-08

- Hero results count animals that spawn between the scan and the hero arriving, like the troops tab already did. Hero HP loss and kills use the expected arrival defence, and the row shows the expected spawn (for example **+3 rat**).

## Travian QoL 1.8.41 — 2026-12-09

- Auction **Prices** tab lists every item seen (sold, listed now or in the grouped view), with - for values that have no sales yet. Row chips show - until sales of that amount exist.

## Travian QoL 1.8.40 — 2026-12-08

- Auction rows and the **Prices** tab use sales of the same item and amount: the average price for that stack size and its price per unit, so x5 and x10 stacks are tracked separately. The price chip compares the whole-stack price with those sales.

## Travian QoL 1.8.39 — 2026-12-08

- Auction house: the panel stays under the auction list when you switch tabs, with no transparent gap above it. Auctions the game closes a moment early now count in the price stats.

## Best Oasis Finder 70.54 — 2026-12-08

- **Send** fills the unit amount fields on the rally point: the suggested troop count, the **add 1 unit** escort and the hero. It never sends; you check and confirm.

## Best Oasis Finder 70.53 — 2026-12-08

- **add 1 unit** now changes the hero results: the unit's attack (with its smithy level) is added to the hero's, the oasis defends against the combined infantry/cavalry mix, and the trip uses the slower of hero and unit. The attack shown in the hero card includes the unit, and toggling it updates the list at once.
- Huns: a mounted hero with an all-cavalry army gets +3 fields/hour (scaled by server speed) for the hero and every unit, in both the hero and troop calculations.

## Travian QoL 1.8.38 — 2026-12-08

- Auction house: the low/high chip only judges auctions ending within 30 minutes (earlier bids are always below final prices). **My bids** shows the end time.

## Travian QoL 1.8.37 — 2026-12-08

- New **Auction house** feature (Hero group). While you browse the hero auctions it records final prices, supply and your bids per server, then shows per-unit prices and a low/fair/high chip on each row, plus **Prices**, **Activity** (best hours to buy and sell) and **My bids** tabs under the list. Read-only: no requests, no clicks.

## Best Oasis Finder 70.52 — 2026-12-08

- The map panel appears as soon as the map loads. It no longer waits up to 1.2 s; only the background server-type check is still delayed.

## Travian QoL 1.8.36 — 2026-12-08

- NPC split detects your tribe from the most common troop icons on the page and remembers it per server, so the NPC screen (which shows no troops) no longer falls back to Romans.

## Travian QoL 1.8.35 — 2026-12-08

- NPC split: the Buildings list uses the same tribe detection as the units, so it shows only your tribe's wall and special building (for example Palisade and Trapper for Gauls). Spartan wall and Asclepeion are not listed yet.

## inactive Opener 5.1.8 — 2026-12-08

- Map tabs open faster: 0.35–0.8 s between tabs (was 0.7–1.6 s), and result pages load with a shorter pause.

## Travian QoL 1.8.34 — 2026-12-08

- Raid order follows sort: Start no longer stops sending raids. The extension only learns the Start request when it carries the clicked list's slots, drops the old saved value, and goes back to the game's own Start if a replay fails.

## Travian QoL 1.8.33 — 2026-12-08

- NPC split: one **Target** picker replaces the Type, Tribe and Unit selects. It lists your tribe's units, then buildings, **Ratio** and **Mix**; a building adds a level box. Fields are dark to match the dialog and the **Fill** text stays readable.

## Travian QoL 1.8.32 — 2026-12-08

- NPC split: **Fill** is a gold button that dims while there is nothing to fill, and the selects are wide enough to show their values.

## Travian QoL 1.8.31 — 2026-12-08

- NPC split panel now sits below the NPC table at full width. It was being placed inside the table, which squeezed it into a narrow column.

## Travian QoL 1.8.30 — 2026-12-08

- NPC split: **Custom** is now **Ratio**. Type a ratio per resource (decimals allowed) and **Fill** splits the whole stock by it, within warehouse and granary capacity.
- NPC split panel layout: controls sit in tidy rows at a fixed height, Leftover sits on the right and hides in Ratio mode, tribe names are capitalised.

## Travian QoL 1.8.29 — 2026-12-08

- Trade routes: the production hover tooltip now shows even when no route is active or stored, with a trade-route change of 0.

## Travian QoL 1.8.28 — 2026-12-08

- Build order: Hero's Mansion now uses the Travian 4 cost (80 / 120 / 70 / 90 at level 1) instead of the Travian 3 one, so oasis-slot steps are costed correctly.

## Travian QoL 1.8.27 — 2026-12-08

- Trade routes: deactivated departures no longer count toward net production, the "Full in" / "Empty in" countdowns or the production page's time to fill. Open the route group on the marketplace once to refresh the stored totals.

## Travian QoL 1.8.26 — 2026-12-08

- New **NPC split** panel in the NPC merchant dialog. Pick a unit of any tribe, a building and level, a custom cost or a mix of units, then **Fill** sets the four boxes so your stock buys the most whole ones. Leftover goes by the target's ratio, your current stock ratio or into one resource, and boxes stay within warehouse and granary capacity. The trade is still confirmed by hand.

## World Watch 1.14.0 — 2026-12-08

- Map: Top 10 Robbers and Top 10 PvE layers ring every village of the players on the latest captured weekly list and label their largest village. The legend lists rank, points and location; the tooltip shows the weekly rank.

## Travian Dark Mode 2.7.9 — 2026-12-08

- Custom round-button colour shows from the first paint: a copy is kept in the Travian site's localStorage and read instantly on load. Replaces 2.7.8, which hid the buttons until the colour loaded.

## Travian Dark Mode 2.7.8 — 2026-12-08

- Custom round-button colour no longer flashes the game's native green on load. The button disc stays hidden until the saved colour is applied.

## Travian QoL 1.8.25 — 2026-12-04

- Build order highlight now plans boost buildings and oases like the settings tab. When the Grain Mill (or another boost building) is the next step, the village centre glows on the resources page and the building slot glows in the village, instead of the next field.

## Travian QoL 1.8.24 — 2026-12-04

- Build order highlights no longer run infinite glow animations. They repainted every frame and made other tabs (YouTube) buffer.

## Travian QoL 1.8.21 — 2026-12-04

- Resource bar tooltips: when trade routes make net production positive, the label reads Full in with the time to full (and Empty in when negative). The game's red styling stays.

## Travian QoL 1.8.20 — 2026-12-04

- Resource bar tooltips: the Full in / Empty in countdown and its clock time include trade routes, using the net production shown in the resources page table.

## Travian QoL 1.8.19 — 2026-12-03

- Build order: the server and village pickers sit on the same line as the Build order title.

## TravAlarm 3.89 — 2026-12-03

- Editing a Farm List timer now updates the repeat interval as well as its next deadline.

## Travian QoL 1.8.18 — 2026-12-03

- Build order: the server, remove and village controls share one height, and the village box is narrower.

## Oasis Finder 70.51 — 2026-12-03

- Hero Best score: a risk band now includes every target up to its maximum HP loss, ranked by score. Lower-loss targets no longer drop below higher-loss ones in a higher band.

## World Watch 1.13.8 — 2026-12-04

- Nearby: Active only checkbox shows active villages. It and Inactive only are mutually exclusive.

## World Watch 1.13.7 — 2026-12-03

- Gold suspects: click a player name to open their profile in a new tab.

## World Watch 1.13.6 — 2026-12-03

- Dashboard: the Heat map tab is removed. The Map tab's oasis heat layer is unchanged.

## World Watch 1.13.4 — 2026-12-03

- Gold suspects: the radius defaults to 7.

## World Watch 1.13.3 — 2026-12-03

- Top 10: a Gain column shows each player's value gained since the previous capture. After a weekly reset the full value counts; players not listed in the previous capture show —.

## Travian QoL 1.8.17 — 2026-12-03

- Build order: the Server label is removed and the server and village pickers line up with the Build order title.

## Travian QoL 1.8.16 — 2026-12-03

- Build order: the Manage villages section is removed.

## Travian QoL 1.8.15 — 2026-12-03

- Settings: Loot Calculator, Farm targets, Oasis history and Build order now list the same servers: every server QoL has saved data for, plus the one open in Travian.

## Travian QoL 1.8.14 — 2026-12-03

- Settings: every server list (Loot Calculator, Farm targets, Oasis history, Build order) has a remove button. A removed server is hidden from all lists; its saved data is kept, and it returns when a Travian tab on that server is open.

## Travian QoL 1.8.12 — 2026-12-03

- Starting guide: thinner frame and softer glow on the highlighted building card.

## Travian QoL 1.8.11 — 2026-12-03

- Starting guide: the building card frame sits just outside the card, so it no longer covers the building name.

## Travian QoL 1.8.10 — 2026-12-03

- Starting guide: the gold frame on the highlighted building card now runs around the whole card, not only its top half.

## Oasis Finder 70.50 — 2026-12-03

- Hero: the HP safety reserve is now 9% (was 7%). The **Safe** risk band is back to 0–7%.

## Oasis Finder 70.49 — 2026-12-03

- Farm list: the oasis tooltip shows the defence as its heading, with one animal per line below.

## Oasis Finder 70.48 — 2026-12-03

- Farm list: the per-animal hover tooltips are removed. Hovering an oasis row shows one tooltip listing its animals and the whole oasis's defence.

## Oasis Finder 70.47 — 2026-12-03

- Hero: the **Safe** risk band now covers 0–9% estimated HP loss (was 0–7%); **Cautious** is 9–12%.

## Oasis Finder 70.46 — 2026-12-02

- Fix: farm list village rows are vertically aligned again. The two-line oasis layout no longer applies to village rows.

## World Watch 1.13.2 — 2026-12-02

- Map: middle-click saved 15c markers to open their game-map tiles in a background tab.

## World Watch 1.13.1 — 2026-12-02

- Map: click saved 15c markers to open their game-map tiles; Ctrl-click opens a background tab.

## Oasis Finder 70.45 — 2026-12-02

- Farm list: rename the empty animal-data label to **None**.

## Travian QoL 1.8.7 — 2026-12-02

- The Farm targets tab now reports oasis animal kills from the past three hours. The feature is renamed **Animal kill scraping**.

## Oasis Finder 70.44 — 2026-12-02

- Fix: preserve scanned animal icons and counts while appending defence and scan-age details on the farm list.


## Oasis Finder 70.43 — 2026-12-02

- Farm list: restore scanned animal icons and counts beneath each oasis name, alongside defence and scan-age information.

## Travian Dark Mode 2.7.7 — 2026-12-02

- Auction house: the "Don't show this message again" label in the 2% fee dialog is readable.

## Oasis Finder 70.42 — 2026-12-02

- Oasis database: the radius filter is now a **Range** with a minimum and a maximum distance (for example 5 – 15 fields). Both values are saved.

## Oasis Finder 70.41 — 2026-12-02

- Farm list: animal icons and counts are removed from oasis rows. Hovering an oasis shows one value, its total defence (cavalry or infantry, matching the list's troops). The bonus and scan-time tooltips are gone, and tooltips no longer stack.

## Travian QoL 1.8.6 — 2026-12-02

- Fix: hovering the farm list no longer shows stacked duplicate tooltips from the bag fill `%` toggle.

## Travian QoL 1.8.5 — 2026-12-02

- **Start button reorder**: when a sort is active, the Start button sends raids in display order instead of the game's native order. The first click in a session passes through so the extension can learn the API format.
- **Bag fill % sort**: a new `%` toggle in the Last Raid column header sorts farm list targets by average bag fill percentage, with distance as a tie-breaker. Bag sort and bounty sort are mutually exclusive.
- **Fix**: resolved an infinite MutationObserver loop that froze the page when opening a farm list.

## Oasis Finder 70.38 — 2026-12-02

- Farm list: one **Def** sort button replaces Inf def / Cav def. It uses cavalry defence when most of the list's troops are cavalry, otherwise infantry.

## Rank Tracker 5.1.26 — 2026-12-02

- Header keeps only the Playtime chip. Hovering it shows how long after the server start you joined.

## Oasis Finder 70.37 — 2026-12-02

- Farm list: the Inf def / Cav def sort buttons no longer spill over the first row, and oases without saved animals show **No scan** so the label fits.

## Rank Tracker 5.1.25 — 2026-12-02

- Drag-to-compare edges snap to the same point as the hover dot, so they line up on series with gaps.

## Next Settlement Calc 2.6.31 — 2026-12-02

- ETA history hover snaps to the first or last sample near the chart edges.

## Next Settlement Calc 2.6.30 — 2026-12-02

- The first village's ETA history starts at the latest moment total CP was at or below 500.

## Travian QoL 1.8.4 — 2026-12-02

- Settings tabs fit the popup again. Inactive tabs show only their icon; hover one for its name.

## Travian QoL 1.8.3 — 2026-12-02

- Bag fill keeps every raid, not just the last 5. Oasis raids read from the map tile also count, using the carry the tile shows.
- Every oasis report read is kept with its kills, not just the last hour.
- New **Oasis history** settings tab: animals killed in total and per species, and per oasis with its raids.

## Next Settlement Calc 2.6.29 — 2026-12-02

- The ETA history Y axis fits every value, so the curve is no longer cut off at the top.

## Travian QoL 1.8.2 — 2026-12-02

- Oasis kills no longer show on the in-game farm list. They stay in the Farm targets tab.
- Farm targets: **Open oases** on each list header and **Open all oases** at the top open the active oases' map tiles in background tabs.

## Next Settlement Calc 2.6.28 — 2026-12-02

- The first village's ETA history starts when total CP reached 500.

## Next Settlement Calc 2.6.27 — 2026-12-02

- ETA history starts after the first off-scale samples, so the curve fills the chart width.

## Next Settlement Calc 2.6.26 — 2026-12-02

- ETA history: early outlier ETAs no longer draw a flat line along the top edge. The curve enters from above the chart instead.

## Travian QoL 1.8.1 — 2026-12-02

- The starting guide's "N left" troop count sits next to the present count, no longer over the training timer.

## Travian Dark Mode 2.7.6 — 2026-12-02

- The theme applies as the page starts loading, so a refresh no longer shows the light theme, a white flash, or colours fading in. Icon-button backgrounds appear with the page.

## Travian QoL 1.8.0 — 2026-12-01

- One **Server** choice is shared by Build order, Farm targets and Loot Calculator. It follows the open Travian tab, and only game-world hosts are listed.
- Build order lists only the chosen server's villages.
- Build highlights stay on while the build queue is full.
- The 7-cranny guide steps raise every cranny to level 1, then 3, then 6, then 7.
- The starting guide shows each step's task **Reward**; **Net res/CP** is now **Res/CP**.

## TravAlarm 3.88 — 2026-12-03

- The next-unit countdown on training cards sits on its own line below the name, like the party card: **next unit 0:10**.

## TravAlarm 3.87 — 2026-12-03

- Training cards show a countdown to the next finished unit while more than one unit remains, for example **5 units remain · next 0:10**. Open the training building once to load its unit batches.

## TravAlarm 3.86 — 2026-12-03

- Opening a village's Town Hall records each running and queued party. The party card then shows the number of parties left and a countdown to the end of the first one, for example **2 parties · next 1:13:20**.

## TravAlarm 3.85 — 2026-12-02

- Farm List and other alarm cards ignore clicks and key presses generated by page or extension scripts. Only a real click, Enter or Space silences or restarts an alarm.
- The last 10 Farm List restarts are recorded locally, so an unexpected restart can be traced.

## TravAlarm 3.84 — 2026-12-02

- Corner radius is another 1px tighter on every rounded box in the widget and popup.

## TravAlarm 3.83 — 2026-12-02

- Corner radius is 1px tighter on every rounded box in the widget and popup.

## TravAlarm 3.82 — 2026-12-01

- The alarm list shows right after a refresh. It is read from saved storage first, instead of waiting for the background to wake up.

## TravAlarm 3.81 — 2026-12-01

- The widget no longer rescans the page, rewrites storage and re-saves every alarm once a second because of the game's own countdowns. Open Travian tabs stay lighter and pages refresh faster.

## World Watch 1.12.1 — 2026-11-29

- The 15c Finder ranks croppers using the best three observed crop oasis bonuses in the centered 7 × 7 area.

## Rank Tracker 5.1.23 — 2026-11-28

- Playtime checks the visible Beginner’s Protection countdown when the popup opens and corrects a stale start after a respawn when the timing is unambiguous.

## Oasis Finder 70.36 — 2026-11-28

- Restored the Hero risk slider beside Sort. Best score prioritizes the selected hero HP-loss band.

## Oasis Finder 70.35 — 2026-11-28

- Units needed forecasts the oasis defence at arrival using the selected team's travel time, scan age, and species spawn timers.
- Troop loss tolerance now sets the estimated casualty limit. The calculator prefers loss-free clears up to 50 troops, then compares net resources across eligible loss thresholds.

## Travian QoL 1.7.17 — 2026-11-28

- The build glow stays visible while the Travian Plus waiting slot is available, even before the village has used it.

## Travian QoL 1.7.16 — 2026-11-28

- The in-game build highlight pauses while the build queue is full and returns when a slot opens.

## Travian QoL 1.7.15 — 2026-11-28

- Starting Guide checks population and CP/day milestones automatically and keeps single-field upgrades highlighted through intermediate levels.

## Travian QoL 1.7.14 — 2026-11-28

- The Starting Guide highlights the village-centre hotspot itself when the next step is a building.

## Travian QoL 1.7.13 — 2026-11-28

- The resources view names the next Starting Guide building above the map and links to the village centre. If building levels are missing, the link prompts you to open the centre.

## Travian QoL 1.7.12 — 2026-11-28

- The Starting guide shows timing goals beside All resource fields to 4 and Party 1.

## Travian QoL 1.7.11 — 2026-11-28

- The village glows on the resources view when the Starting guide points to a village-centre build.
- Empty plots have a visible outline for first builds such as a level-zero Cranny.
- A wall upgrade highlights both halves of the wall.

## Travian QoL 1.7.10 — 2026-11-28

- The Starting guide upgrades all-field steps in rounds, highlighting the lowest available field across the requested types.

## Travian QoL 1.7.9 — 2026-11-28

- The Starting guide recommends an empty building slot and marks the building choice in the construction menu.
- **Use this village layout** saves preferred building positions locally for use across worlds.
- The guide skips buildings already under construction.

## Travian QoL 1.7.8 — 2026-11-28

- The Starting guide highlights the next resource field even when the construction queue is full.
- The guide remembers whether completed steps are hidden.

## Travian QoL 1.7.7 — 2026-11-28

- Build order: **Use best** stays available and refreshes planned oasis slots from the best known free oases, including when those slots are filled. Owned oases stay in place.

## Travian QoL 1.7.6 — 2026-11-28

- Build order: open **Manage villages** and click the × beside the village you want to remove.
- An incomplete Starting guide opens at the top when the latest village count for that world is one, even if older entries are still in the selector.

## Travian QoL 1.7.5 — 2026-11-28

- Build order: **Remove village** clears the selected village’s saved snapshot and replaces the visibility checklist. Villages with the same name on the same world show coordinates or an ID. Reopening a village’s resources view adds it back with its saved progress and settings.

## Travian QoL 1.7.4 — 2026-11-28

- Build order: click a starting guide step name to check it off. Step names use the full available column width.
- With more than one village on a world, the starting guide opens collapsed at the bottom of Build order.
- Use **Manage villages** to hide and restore villages in the selector while keeping their progress and settings.


## Travian QoL 1.7.3 — 2026-11-28

- Build order **Nearby**: with Oasis Finder (OasisCalc) running on the map, every tile in each map view it loads is recorded, not only hovered tiles. QoL listens to the map data OasisCalc already passes along and adds no page script of its own. Without OasisCalc, hovering tiles still works.

## Travian QoL 1.7.2 — 2026-11-28

- The starting guide card stays above the other Build order cards until every required step is done (optional steps do not count), then moves below them.

## Travian QoL 1.7.1 — 2026-11-28

- Starting guide drives the in-game highlight while the account has one village: the resource field on the resources view and the building on the village centre view. The payback highlight returns once the second village is settled.
- The guide card leads the Build order tab until the second village is settled, then moves below the other cards.
- Farm targets tab: space between the farm list name and its target count.

## World Watch 1.11.0 — 2026-11-27

- Saves public `map.sql` snapshots and game terrain from normal map responses. DevTools is no longer required.
- Adds an optional map grid scan with a configurable centre and radius, progress, and a Stop button. The scan visits and saves map views in the existing game tab.

## World Watch 1.9.0 — 2026-11-27

- Compare spawn areas and first settlements on a heat map. Inspect individual oases and valleys, compare quadrant coverage, and export the filtered evidence to CSV.

## World Watch 1.8.1 — 2026-11-27

- The map wraps in both directions at every zoom level. Wide views show the opposite side of the world, including villages, overlays, and coordinates.

## World Watch 1.7.12 — 2026-11-27

- The popup shows **No map data yet** when Travian returns an empty map download. World Watch keeps any saved snapshots and tries again on the next check.

## Travian QoL 1.7.0 — 2026-11-27

- Build order tab: new **Starting guide · 4 party farming** card, based on the 4 party farming start by Caim. Steps tick automatically from the field and building levels the game shows; tasks, parties and troops are ticked by hand. Shows each step's cost and net resources per culture point. See [Starting guide](docs/starting-guide-4p.md).
- The village centre scan now also records the levels of warehouse, granary, smithy, marketplace, embassy, barracks, stable, workshop, academy, cranny, town hall, residence, rally point and wall for the guide.

## Travian QoL 1.6.30 — 2026-11-27

- Farm targets tab is grouped by farm list in the game's order, with collapsible list headers showing target count and average bag fill.
- Targets removed from a farm list are dropped from the tab once that list is expanded on the Farm List page.

## Travian QoL 1.6.29 — 2026-11-27

- Settings header: tab labels stay on one line; the version number and the Saved indicator are removed.

## Travian QoL 1.6.28 — 2026-11-27

- New **Farm targets** settings tab: every farm list target with its list, distance, carry, bounty, bag fill and, for oases, animals killed in the past hour. Sortable, per server.

## Travian QoL 1.6.27 — 2026-11-27

- Oasis kills check tile report lists only while the oasis is being raided: checks start on a new raid and stop 30 minutes after the last one (was 2 hours). Opening the farm list no longer starts checks on its own.

## Travian QoL 1.6.26 — 2026-11-27

- Oasis kills no longer miss raids: every oasis raided in the last 2 hours has its map tile report list checked every 15–20 minutes on any game page, and unread raids from the last hour are read with their own times.

## Travian QoL 1.6.25 — 2026-11-27

- Farm list shows animals killed at each oasis in the past hour, before the bounty sum. New oasis raid reports are read in the background while the farm list is open, one at a time with random gaps.

## TravAlarm 3.76 and NPC Calculator 3.3.0 — 2026-11-27

- FNPC moved from TravAlarm to the NPC Calculator, with the same features: affordability time and countdown, returning raids and incoming merchants, background refresh, and 1h raid income for raids still on their way out.
- FNPC now uses only the page's own production data, so TravAlarm no longer fetches the production statistics page for it.
- TravAlarm deletes its old FNPC data on update. The NPC Calculator rebuilds it as the rally point and marketplace are read.

## Travian QoL 1.6.24 — 2026-11-27

- Farm list shows each target's average bag fill over its last 5 raids, before the bounty sum, in red below 30%.

## TravAlarm 3.75 — 2026-11-27

- FNPC estimates raids still on their way out from each village's raid bounty over the last hour. Raids already returning still count at their exact amount and time.

## TravAlarm 3.74 — 2026-11-27

- FNPC updates returning raids and incoming merchants on its own: while an FNPC time is shown, the active village's rally point and marketplace are re-read in the background, at most once every 5 minutes (shared across tabs, paused while the tab is hidden).
- Fetch cooldowns now survive page reloads.

## TravAlarm 3.73 — 2026-11-26

- FNPC time no longer appears under raid bounty in the rally point troop movements.

## TravAlarm 3.72 — 2026-11-26

- Game tabs left open across an extension reload or update stop polling and no longer log `Extension context invalidated` errors.

## Oasis Finder 70.25 — 2026-11-26

- Map oasis **Clear** table redraws when the selected unit's smithy level, the hero health limit or hero stats change.

## Oasis Finder 70.24 — 2026-11-26

- **Troops** with no counts entered hides targets that need more than the troop cap.

## Oasis Finder 70.23 — 2026-11-26

- **Troops** with no counts entered sends the count with the best net resources per troop, starting from the fewest that clear the oasis within the risk level's loss limit and staying within the troop cap.

## Oasis Finder 70.22 — 2026-11-25

- Strongest-first farm-list sorting now places observed defences above the base score of 10. Saved animal counts also show their scan age.

## Travian QoL 1.6.23 — 2026-11-25

- Show the default Loot Calculator badge position as X 0, Y 0 in both settings views while preserving existing placements.

## Oasis Finder 70.21 — 2026-11-25

- Map oasis **Clear** heading uses the dialog text colour; the table sits 8px higher.

## Oasis Finder 70.20 — 2026-11-25

- Map oasis **Clear** table shows one unit: the one chosen under **Troops → Unit** (formerly **Preview**). The **Time** column is removed. The table updates when the unit, risk, hero or Tournament Square settings change.

## Oasis Finder 70.19 — 2026-11-25

- Fix: the map oasis dialog's **Clear** table did not appear because animal icons are `<img>` elements, not `<i>`.

## Oasis Finder 70.18 — 2026-11-25

- Troops: troop counts now use one raid model with per-unit-type rounding; the smithy bonus uses the game formula (TT 127.8 attack at level 20).
- Risk now sets both the reserve animals added for scan age and travel time and the most of each unit type that may die. Reserve follows the observed species mix and never exceeds the observed total.
- With troop counts entered, rows show **Clears** or **×k** (copies of the team needed) and sort clearing targets first. The hero HP limit raises the troop count instead of hiding the target.

## Oasis Finder 70.17 — 2026-11-25

- Map oasis dialog shows a **Clear** table: how many of each unit to send to clear the oasis, predicted losses and travel time. Uses the panel's village, smithy levels, Tournament Square, hero and risk settings.

## Oasis Finder 70.16 — 2026-11-25

- Fix: the extension failed to load because `analyzer.js` contained a non-UTF-8 byte.

## Travian QoL 1.6.22 — 2026-11-25

- Build order: Nearby coordinates no longer render `|-` as a ligature. Updated Build order screenshot.

## Travian QoL 1.6.21 — 2026-11-25

- Build order: **Nearby** under the oasis slots ranks the free oases within 3 tiles of the village (the 7×7 annex range) by extra production per hour for that village. Oasis tiles are recorded when you hover or open them on the map (**Seen n/48**). **Use best** fills empty slots with the best ones as planned.

## Travian QoL 1.6.20 — 2026-11-25

- Build order: per-village **Simulate to level 20** toggle in the Build order tab; it also applies to the in-game field highlight.

## Travian QoL 1.6.19 — 2026-11-25

- Report opener: only real report links are opened; rows whose first matching link led to the rally point no longer open it.

## Travian QoL 1.6.18 — 2026-11-25

- Report opener: the Open Unread button appears on the next frame after the reports list renders, not after a 100 ms debounce.

## Travian QoL 1.6.17 — 2026-11-25

- Build order: fields with an upgrade already queued in game are listed above Next upgrades in green, marked Upgrading.

## Travian QoL 1.6.16 — 2026-11-25

- Build order: a Boost buildings list under Next upgrades shows the plan step at which each Sawmill, Brickyard, Iron Foundry, Grain Mill and Bakery level becomes worth building, or the missing prerequisite (field level 10 / Main Building 5).

## Travian QoL 1.6.16 — 2026-11-25

- Production overview: add a **Time to fill** row showing how long an empty storage takes to fill at the village's production plus its recorded trade-route balance.

## Travian QoL 1.6.15 — 2026-11-25

- Build order: the gold +25% toggle now applies to the whole account, the Hero's Mansion level selector is removed (game level is used), and the popup opens on the village of the active tab.

## Travian QoL 1.6.14 — 2026-11-25

- Open Build order by default and remember the last selected popup tab. Features is now last on the tab bar.

## Oasis Finder 70.14 — 2026-11-25

- Show species icons and sort farm targets by observed defence against infantry or cavalry in either direction.

## Oasis Finder 70.13 — 2026-11-25

- Show saved animal counts by species beneath each oasis on the native farm list.

## Travian QoL 1.6.13 — 2026-11-25

- Open selected farm targets in background tabs 180 ms apart.

## Travian QoL 1.6.12 and TravAlarm 3.71 — 2026-11-25

- Removed the Net resources row from combat simulations and excluded simulator rewards from FNPC timers.

## Travian QoL 1.6.11 — 2026-11-25

- Smithy efficiency rates attacking units on attack: Haeduan, Swordsman, Khopesh Warrior and rams no longer use their defence. Hybrid units keep the larger stat.

## Travian QoL 1.6.10 — 2026-11-25

- Build order: a resource field that already has an upgrade in the queue no longer glows; the glow moves to the next best field.

## Travian QoL 1.6.9 — 2026-11-25

- Build order: on the resources page only the next field glows; the numbered badges on the following fields are gone.

## Travian QoL 1.6.8 — 2026-11-25

- Build order plans more than fields: Sawmill, Brickyard, Iron Foundry, Grain Mill and Bakery (+5% per level, with their requirements) and the Hero's Mansion levels needed to take an oasis (10 / 15 / 20). Mark each oasis as owned or planned; planned ones are scheduled when their payback beats the next field.
- Building levels are read from the village centre and can be changed in the tab; Gold +25% is a switch. Steps show 12 upgrades.
- The oasis picker and resources use the game's icons in the installed copy.

## Travian QoL 1.6.7 — 2026-11-25

- Smithy efficiency now includes the smithy building: each unit's break-even adds an even share of the smithy level's cost, split over the units listed on the page (as Friso's "Include Smithy cost").

## Travian QoL 1.6.6 — 2026-11-25

- Smithy efficiency: on the smithy page, each unit upgrade shows how many of that unit the next level needs to be worth its cost (break-even, as in Friso's Travian Tools), next to how many you have; green once you have enough. Spartan units are not covered yet.

## Travian QoL 1.6.5 — 2026-11-25

- Build order tab: the production bonus is now set by picking up to three oases (25% of a resource, 50% crop, or a resource 25% + crop 25%) plus an editable building bonus % per resource. The totals per resource are shown under the pickers. A bonus entered before this version becomes the building bonus.

## Travian QoL 1.6.4 — 2026-11-25

- Build order moves out of the game page into a **Build order** tab in QoL settings: pick a village, set its production bonus per resource, and see the next 10 field upgrades with cost and payback. The resources page keeps the glow and numbered badges, and they update when a bonus changes. A village appears in the tab after its resources page has been opened once.

## Travian QoL 1.6.3 — 2026-11-25

- Reverted 1.6.2: the combat simulator shows Net resources only when the simulation gains resources again.

## Travian QoL 1.6.2 — 2026-11-25

- Combat simulator: the Net resources row now also shows when the simulation gains nothing (for example a village attack). It is then the attacker's resources lost, shown as a negative number.

## Travian QoL 1.6.1 — 2026-11-25

- Farm lists: the arrow above the slot state column toggles "enabled first", which moves disabled targets below enabled ones in every list. Each group keeps its current order, including bounty sort. The setting is remembered.

## Travian QoL 1.6.0 — 2026-11-25

- New **Build order** feature: on the resources page the resource field with the shortest payback glows, the next 5 upgrades are numbered, and a panel under the production table lists them. Per-village production bonus % inputs weight the ranking.
- Farm-list edit chooser: the extra edit links no longer appear when the target is in only one farm list.

## Travian QoL 1.5.3 — 2026-11-25

- Counter-attack tab reworked: server speed and map size sit in the tab header, the attacker's coordinates and slowest unit are part of the incoming-attack card, and TS / boots / artefact fold into a Bonuses line per side that shows the values in use. The tab fits the popup without scrolling.
- Loot Calculator: "Badge offset" is renamed "Badge position", and a server's report-badge switch now falls back to the default (all servers) value, which is on.

## Travian QoL 1.5.2 — 2026-11-25

- Counter-attack tab reworked: inputs on the left in Incoming attack / Attacker / Your counter blocks, result pinned on the right so the launch countdown stays visible while typing.
- "Arrives in" accepts the timer pasted with surrounding text (e.g. `in 1:12:30 hrs.`); missing target, attacker coords or arrival are outlined; with no counter village set, the result points to the village table.

## Travian QoL 1.5.1 — 2026-11-25

- Loot Calculator settings reworked: tribes are a row of buttons, the default unit is picked from a list with game unit icons and carry capacity bars, and badge settings sit in one strip. The debug logging switch is removed from the menu.

## Travian QoL 1.5.0 — 2026-11-25

- Settings menu reworked: tabs move to a top bar with a save indicator and version, features are grouped (Farm lists, Reports, Hero, Resources, Tools) in two columns, each group has its own on/off switch, and All on / All off buttons switch every feature at once.
- Loot Calculator and Counter-attack tabs use the new layout; the server picker sits in the Loot Calculator header.

## Travian QoL 1.4.11 — 2026-11-25

- Farm-list edit chooser: on the map, a target that is in several farm lists gets one edit link per list, so you can choose which list's slot to edit. Lists are learned when you expand them on the Farm List page; a note shows how many are not loaded yet.

## Next Settlement Calc 2.6.25 — 2026-11-25

- ETA history ranges are now 24h, 48h, 72h, 7d and All.

## Next Settlement Calc 2.6.24 — 2026-11-25

- The ETA history skips logged samples whose CP reads below an earlier sample. Those were CP misreads from before 2.6.23 and showed as a spike just before a target was reached.

## Next Settlement Calc 2.6.23 — 2026-11-25

- The main forecast now follows the game's production growth trend instead of the lower of that trend and the planner's own few-day readings. Replayed against logged forecasts, the average error of forecasts made 3–7 days ahead falls from 27 h to 20 h, and from 42 h to 32 h for forecasts over a week ahead; short-range forecasts are unchanged. Without a history trend it falls back to the planner's readings. The growth overlay takes the faster of the two.
- After CP passes a village threshold, the CP total no longer drops to the CP earned since that threshold until the village is founded.

## Travian QoL 1.4.10 — 2026-11-25

- Trade routes: the **Production per hour** net values are written while the page loads, so the numbers no longer appear late.

## Rank Tracker 5.1.19 — 2026-11-25

- Stops sending raid income to TravAlarm, which no longer uses it for FNPC. The cached raid income summaries are deleted on update.

## Travian QoL 1.4.9 — 2026-11-25

- Trade routes: the **Production per hour** values no longer flicker from the game's numbers to the net numbers on page load.

## Travian QoL 1.4.8 — 2026-11-25

- Trade routes: the **Production per hour** table no longer adds two columns. Each value shows net production after trade routes; hover it for the game's production and the trade-route change.

## Travian QoL 1.4.7 — 2026-11-25

- The resources page **Production per hour** table adds two columns: trade-route balance per hour (incoming minus outgoing) and net production after routes. Routes are read from **Marketplace → Trade routes** when you open it; expand each route group once to record it.

## TravAlarm 3.70 — 2026-11-25

- Re-selecting the same Farm List preset preserves its deadline. A reset from an outdated card cannot move a newer countdown. Farm List reminders use their own sound setting even when the label contains an emoji.

## TravAlarm 3.69 — 2026-11-25

- Completing construction or research immediately with gold now removes those alarms from the list when you confirm, instead of leaving them until the queue is scanned again.

## TravAlarm 3.68 — 2026-11-25

- FNPC adds returning raid bounties and incoming merchant deliveries at their arrival times, each capped by storage, instead of an hourly raid income average. TravAlarm reads them from the rally point overview and the marketplace when you open those pages; it sends no extra requests.
- TravAlarm no longer receives raid income from Rank Tracker.

## Travian QoL 1.4.6 — 2026-11-25

- Counter-attack calculator: troop speed now follows Travian's server rules (x2 on 2x, 3x and 5x servers, x4 on 10x). Before, a 3x server moved troops at x3, so launch times were off.
- Counter-attack calculator: **Land after (s)** lands the counter that many seconds after the attacking army is home.
- Counter-attack calculator: a table lists the launch time from each of your villages, soonest first, with missed launches last. Select a row to use that village as the interceptor.

## Rank Tracker 5.1.18 — 2026-11-25

- Removed raid income from the game's Production per hour table and stock bar tooltips (added in 5.1.17). Raid income still reaches TravAlarm for FNPC.

## Travian NPC Calculator 3.2.25 — 2026-11-25

- Removed the green "Resources Needed" panel on the marketplace and the calculator's "Send to Indicator" button that filled it. **Pull from Hero** is unchanged. Data the panel saved is cleared on the next page load.

## TravAlarm 3.67 — 2026-11-25

- Categories are back in their fixed order. Timers within each category still run from soonest to latest.

## Rank Tracker 5.1.17 — 2026-11-24

- Adds raid income to the game's production figures: the Production per hour table on the resources page, and the Production and Full in / Empty in lines in the stock bar tooltips. Raid income per hour is split evenly over the four resources and is ignored when the latest statistics sample is over 24 hours old.

## TravAlarm 3.66, Rank Tracker 5.1.16 — 2026-11-24

- FNPC time includes raid income per hour from Rank Tracker again. Rank Tracker sends it to TravAlarm through extension messaging, so nothing is written to the game page. Raid income older than 24 hours is ignored.
- TravAlarm now has a fixed extension ID. In Chromium browsers it installs as a new extension: settings and reminders from the previous install are not carried over.

## Travian QoL 1.4.5 — 2026-11-24

- Counter-attack calculator: hero boots now speed up only the fields beyond the first 20 and add to the Tournament Square bonus, as in the game. Before, boots sped up the whole trip, so launch times with boots were off.
- Counter-attack calculator: **Arrives in** takes the countdown of an incoming attack (h:mm:ss) and fills in the arrival time.

## Travian QoL 1.4.4 — 2026-11-24

- Loot Calculator: the combat simulator's statistics table shows **Total resources gained** and **Net resources**, like oasis reports. Both update after each simulation.

## TravAlarm 3.66 — 2026-11-24

- Drag the widget by its title bar to move it. The position is saved and kept on screen.
- The toolbar icon opens a settings popup: panel width, opacity, accent color, start minimized, a custom color for each category and training building, and reset buttons. Changes apply to open Travian tabs immediately.
- Categories are ordered by their soonest timer, so the timer that finishes next is always at the top.

## TravAlarm 3.65 — 2026-11-24

- FNPC shows the time left in hours and minutes next to the clock time, for example "FNPC: 18:40 · 2h 15m". The countdown updates every minute.
- FNPC is recalculated whenever the page changes instead of once per page load, so it follows stock changes from returning raids, merchants or spending, and disappears once the cost is affordable.

## Rank Tracker 5.1.14 — 2026-11-22

- Adds Average rank under Graph → Filters → Overview, using the same calculation as Now.
- Renames the graph controls to Filters, Time Interval, and Average Over, and clarifies the Fields and Raiding labels. Saved metric selections and groups retain their existing references.

## TravAlarm 3.63 — 2026-11-21

- Keeps same-named Farm List and Daily reminders independent, resets Farm List reminders using the current preset interval, and shows DONE only once the countdown reaches its deadline.

## Rank Tracker 5.1.13 — 2026-11-21

- Moves Choose metrics to the top of Graph and clarifies the Show last and Group points controls.
- Starts Graph with the Ranks group, which includes general ranks plus weekly PvE and Robbers.

## Travian Dark Mode 2.7.4 — 2026-11-21

- Renamed Travian Dark Mod to Travian Dark Mode.
- Added a popup toggle for night-time village and resource field assets. The setting is on by default and takes effect in open Travian tabs.

## Browser compatibility — 2026-11-21

- Added Firefox installation instructions and background support for Oasis Finder 70.11, TravAlarm 3.62, Travian QoL 1.4.3, Rank Tracker 5.1.12, Next Settlement Calc 2.6.22, World Watch 1.7.7.
- TravAlarm plays alarms from the Firefox background page.
- Next Settlement Calc also plays its target alarm from the Firefox background page.

## Rank Tracker 5.1.11 — 2026-11-21

- Brings all graph controls above the chart, with time controls on the left and metric controls on the right.

## Rank Tracker 5.1.10 — 2026-11-21

- Moves the Window and Interval controls above the full-width chart and puts all metric categories in a single grid.

## Rank Tracker 5.1.9 — 2026-11-20

- Makes Graph metric categories collapsible so all categories fit without scrolling.

## Rank Tracker 5.1.8 — 2026-11-20

- Adds the hourly income breakdown to the Production graph.

## Next Settlement Calc 2.6.21 — 2026-11-20

- Makes the gate icon slightly taller while keeping its width.

## Larger Next Settlement Calc icon — 2026-11-20

- Enlarges the gate artwork to match World Watch at toolbar size.

## Larger extension icons — 2026-11-20

- Enlarges the artwork to match World Watch in NPC Calculator 3.2.23, Oasis Finder 70.10, TravAlarm 3.61, Travian QoL 1.4.2, Rank Tracker 5.1.7.

## World Watch 1.7.6 — 2026-11-20

- Redraws the watchtower straight-on with flat amber shading and an emerald base.

## Travian NPC Calculator 3.2.22, Travian Dark Mod 2.7.2 — 2026-11-20

- Travian NPC Calculator: the dragged slider handle sits 3 px left of the cursor, and the drag scale uses a track 3.5 px shorter, matching the installed build.
- Travian Dark Mod: version 2.7.2 matches the installed build. No behaviour change.

## TravAlarm 3.60, Travian NPC Calculator 3.2.21, Travian QoL 1.4.1 — 2026-11-20

Travian renamed its pages: `dorf1.php` is now `/resources`, `dorf2.php` is `/village`, `karte.php` is `/map` and `build.php` is `/building`.

- TravAlarm: production, crop alarms, the empty build queue check, training, settler and research scans work on the renamed pages again. The timer widget hides on the full-screen `/map` again.
- Travian NPC Calculator: server type detection runs on `/resources`, and the needed-resources indicator shows on the renamed marketplace page.
- Travian QoL: the to-do list no longer shows on `/village/statistics` pages.

## Travian QoL 1.4.0 — 2026-11-20

- The in-game to-do list shows again. Travian renamed its village pages to `/resources` and `/village`, so the widget never started.
- Farm-list bounty sort and multi-select work on the renamed `/building` farm-list page. Upgrade target values work on `/building` pages too.
- Farm-list bounty sort: choose **By bounty** again to switch between high to low and low to high.
- Farm-list bounty sort: opening a farm list no longer makes the page jump, and new rows are sorted before they show.
- Removed the Skip Ads feature and its settings tab.

## World Watch 1.7.5 — 2026-11-19

- Uses a sandstone watchtower on an emerald terrain tile as the extension icon.

## World Watch 1.7.4 — 2026-11-19

- Replaces the globe with a broad folded map and an emerald location marker.

## World Watch 1.7.3 — 2026-11-19

- Enlarges the globe within the extension icon so it reads more clearly in the toolbar.

## TravAlarm 3.59 — 2026-11-20

- Farm list alarms no longer show a tractor emoji in their names. Existing farm list alarms display without it too.

## Next Settlement Calc 2.6.19 — 2026-11-19

- With the ETA history open, the forecast card and spacing are tighter so the whole chart fits in the popup without scrolling.

## TravAlarm 3.58 — 2026-11-19

- Refines the hourglass icon with two-tone gold caps and emerald sand in both chambers.

## Travian NPC Calculator 3.2.20 — 2026-11-19

- Adds a darker emerald rim to the green pan of the balance icon.

## Travian NPC Calculator 3.2.19 — 2026-11-19

- Replaces the abacus icon with a merchant's balance scale.

## TravAlarm 3.57 and Travian NPC Calculator 3.2.18 — 2026-11-19

- TravAlarm has a new hourglass icon and a description that highlights incoming attack alerts and timers.
- NPC AutoMerchant is now Travian NPC Calculator. The new abacus icon and description highlight troop and resource calculations.

## Extension icon refresh — 2026-11-19

- Updated NPC AutoMerchant 3.2.17, Oasis Finder 70.9, TravAlarm 3.56, Travian QoL 1.3.8, Rank Tracker 5.1.6, World Watch 1.7.2 with new charcoal, amber and emerald icons that match Next Settlement Calc. Each icon ships at 16, 32, 48 and 128 pixels.

## Next Settlement Calc 2.6.18 — 2026-11-19

- The ETA history is split per CP target: each village's chart starts when the previous threshold was reached and ends when this one was reached. CP/d follows the same window.

## Travian QoL 1.3.7 — 2026-11-19

- The "(at HH:MM)" time in the resource bar tooltips no longer disappears a second after hovering: it is re-added whenever the game re-renders the tooltip. If the countdown is live, the clock follows it.

## TravAlarm 3.55 — 2026-11-19

- FNPC time uses the game's own production and storage figures embedded in each page (net crop, hero and oasis bonuses included) instead of cached statistics that went stale after upgrades. The shown minute rounds up so it is never earlier than the real time.

## TravAlarm 3.54 — 2026-11-19

- FNPC time now simulates each resource: production stops at warehouse/granary capacity and draining crop stops at 0. Shows "NPC: Storage too small" when a single cost exceeds capacity, and adds "(+Nd)" when the time falls on a later day.

## Next Settlement Calc 2.6.17 — 2026-11-18

- Adopts the Culture Gate icon for the toolbar, extension listing and notifications.

## Next Settlement Calc 2.6.16 — 2026-11-18

- Uses an amber village marker and emerald map ring for a clearer toolbar icon.

## Next Settlement Calc 2.6.15 — 2026-11-18

- Matches the extension icon to the popup’s charcoal, amber, and emerald palette.

## Next Settlement Calc 2.6.14 — 2026-11-18

- Adds an illustrated village plot icon for the toolbar, extension listing and notifications.

## Travian Dark Mod 2.7.1 — 2026-11-18

- The small button background image loads again; its URL lost every letter "n".
- Loading a page with Dark Mod switched off no longer replaces the game's own theme.
- Popup: the switch has a screen-reader name and a visible focus ring, favourites have colour names, and motion respects reduced-motion settings.
- Failed setting saves are logged instead of failing silently.

## Travian Dark Mod 2.7.0 — 2026-11-18

- Night Mode is renamed Travian Dark Mod for the Chrome Web Store.
- Adds 16, 32, 48 and 128 px icons in place of the single 1440 px icon.
- The small button background follows the game's current asset version instead of a fixed one.

## OasisCalc 70.8 — 2026-11-18

- Fetch Troops works again after Travian moved the rally point to `/building`. It now fails only when the returned page is not the rally point, and the reason shows on the button.
- Farm list badges and sorting load on the new `/building` rally point pages.
- The finder panel loads on the new `/map` page, and result links open there.

## Travian QoL 1.3.6 — 2026-11-18

- Resource bar tooltips show the clock time when a resource is full or empty.

## TravAlarm 3.53 — 2026-11-18

- Replaced the extension icon with the illustrated Ribbon Clock.

## TravAlarm 3.52 — 2026-11-18

- The extension has a new watchtower and bell icon in four sizes.

## TravAlarm 3.51 — 2026-11-17

- Moved the alarm widget 35 px down.

## TravAlarm 3.50 — 2026-11-17

- Fixed a widget error that left alarm countdowns displaying `--:--`.

## NPC AutoMerchant 3.2.16 — 2026-11-18

- Slider drag scale uses a track 2 px longer.

## NPC AutoMerchant 3.2.15 — 2026-11-18

- Slider drag handle offset set to 1 px left of the cursor.

## NPC AutoMerchant 3.2.14 — 2026-11-18

- Slider drag handle offset changed to 1.5 px left of the cursor.

## NPC AutoMerchant 3.2.13 — 2026-11-18

- Slider drag handle offset changed to 2 px left of the cursor.

## NPC AutoMerchant 3.2.12 — 2026-11-18

- Slider drag handle offset changed to 1 px left of the cursor.

## NPC AutoMerchant 3.2.11 — 2026-11-18

- Slider drag handle offset changed from 5 px to 1 px right of the cursor.

## NPC AutoMerchant 3.2.10 — 2026-11-18

- Slider drag places the handle 5 px to the right of the cursor.

## NPC AutoMerchant 3.2.9 — 2026-11-18

- Slider drag animates the handle over 60 ms instead of switching the animation off.

## NPC AutoMerchant 3.2.8 — 2026-11-18

- Slider drag feels snappier: the handle's 250 ms animation is switched off while dragging, and the first move applies immediately.

## NPC AutoMerchant 3.2.7 — 2026-11-18

- Slider drag keeps the handle under the cursor (it now maps onto the slider track, not the whole bar) and no longer selects text while dragging.

## NPC AutoMerchant 3.2.6 — 2026-11-18

- Slider drag now scales to the full merchant capacity (it stopped at one merchant's load) and updates once per frame to remove lag.

## NPC AutoMerchant 3.2.5 — 2026-11-18

- Marketplace Send resources sliders can now be dragged; before, only clicking set the amount.

## NPC AutoMerchant 3.2.4 — 2026-11-17

- Restored the per-resource lock buttons in the NPC trade screen. Locks now run in the extension's isolated world with no page-level hooks or globals.

## NPC AutoMerchant 3.2.3 — 2026-11-17

- Softened the amber and green transfer amounts in night mode and switched the light theme’s projected stock to the dialog’s neutral text color.

## NPC AutoMerchant 3.2.2 — 2026-11-17

- Required amounts appear in amber, projected stock turns green at or above the resource target, and transfer inputs use the game's text color.

## World Watch 1.7.1 — 2026-11-17

- Keep valid 15c rows when a map batch includes invalid rows. Opening a confirmed 15c tile in-game also saves it with DevTools closed. Oasis scoring now covers the eight adjacent tiles in a centered 3 × 3 square.

## World Watch 1.7.0 — 2026-11-17

- Shows saved 15c tiles on the World Watch map and compares the best three observed crop oasis bonuses around them. The finder separates potential from bonuses that were free when observed and reports tile coverage.

## World Watch 1.6.0 — 2026-11-17

- Added the **15c Finder**. It saves confirmed cropper coordinates from valley tooltips or from normal map batches while DevTools is open.

## Rank Tracker 5.1.1 — 2026-11-17

- Removed the Open column from the Now table.

## NPC AutoMerchant 3.2.1 — 2026-11-17

- Restored the required amounts in parentheses after the green projected stock in transfer dialogs opened from building costs.

## OasisCalc 70.7 — 2026-11-17

- The Oasis Database remembers its radius filter between visits.

## NPC AutoMerchant 3.2.0 — 2026-11-17

- Transfer dialog amounts now use clearer red for resources still needed and green for resources requiring no transfer.

## TravAlarm 3.47 — 2026-11-16

- A category's clear button removes its timers without asking for confirmation. **Clear All** still asks.

## TravAlarm 3.46 — 2026-11-16

- New: a power button in the widget title bar ignores the current server. An ignored server shows only a **Resume** pill; TravAlarm makes no requests and adds no alarms there.

## TravAlarm 3.45 — 2026-11-16

- Fixed: the active village no longer flips to another village (and sometimes stays there) after a refresh or click. TravAlarm no longer loads other villages' pages in the background, because each such load switches the game's active village.
- Attack timers are read only from the village you are on. Attacks on other villages get timers when you open that village.
- Granary-empty timers for villages with negative crop are measured only for the village you are on.

## Rank Tracker 5.0.34 — 2026-11-12

- Opening the popup within 30 seconds of the last refresh skips the update (was 10 seconds).

## Rank Tracker 5.0.33 — 2026-11-12

- Drag comparisons include the time-weighted average across the selected range.
- Renamed the production breakdown to **Fields + raiding** and removed both **Avg/h** raiding graph options.

## World Watch 1.4.0 — 2026-11-12

- Reads your village list from the game sidebar. The dashboard gets a **Your village** selector that fills **Point (x|y)** and **Centre (x|y)**; the inputs stay editable. Your villages are ringed blue on the map.

## TravAlarm 3.43 — 2026-11-11

- Stable alarms use a brown accent so they no longer look like the gold Hero alarms.

## Travian QoL 1.3.3 — 2026-11-11

- Report statistics: the **Hero XP** row uses the scroll icon. 1.3.2 showed the bandage icon by mistake.

## Travian QoL 1.3.2 — 2026-11-11

- Report statistics: the **Hero XP** row shows the scroll item icon instead of the hero icon.

## TravAlarm 3.42 — 2026-11-11

- Training alarms (Stable, Great Stable, Workshop, Academy, Smithy, Hospital, Trapper and others) now show their own building icon instead of the Barracks icon. Settlers use the generic building icon.

## TravAlarm 3.41 — 2026-11-11

- Settlers and research countdowns now use the same timer text styling as all other active alarms. Category colors remain on names and accents.

## World Watch 1.3.0 — 2026-11-11

- Map: **Top 10** and **Top 100** checkboxes ring the largest accounts by population; Top 10 are labelled with rank and name and listed in the legend. The tooltip shows rank.
- Map: panning works in every direction at every zoom. Before, when the whole world fitted the window width, only up and down worked.

## World Watch 1.2.0 — 2026-11-11

- Map fills the free page area (minimum 543 × 401 px) and zooms out to the whole world.
- Lines mark the world edge at ±200; outside the world is dark when it is smaller than the window.

## World Watch 1.1.0 — 2026-11-11

- New **Map** tab: Travian-style map at 60 px per field (100 %), 543 × 401 px window, zoom down to 5 %. Shows the newest spawns, their distance band, and the top 10 alliances with labels at their centres. Hover for player, alliance and population.

## World Watch 1.0.0 — 2026-11-11

- New extension. Fetches a watched world's public `map.sql` on a timer, keeps a snapshot when it changes, and shows sign-up growth, spawn ring per quadrant, population gains per account and alliance centres, with CSV export.

## Rank Tracker 5.0.29 — 2026-11-11

- Graph: selectable average raiding per hour with and without animals, using a trailing 3-hour window in both graph modes.

## TravAlarm 3.38 — 2026-11-11

- New **Academy research** and **Smithy upgrade** alarms per village. They are set or updated when the Academy or Smithy page is opened.

## Travian QoL 1.3.1 — 2026-11-10

- Upgrade target values compare the built level with the next level. Before, queued upgrades shifted both numbers to the levels after the queue.

## Travian QoL 1.3.0 — 2026-11-10

- New **Upgrade target values** feature: building pages show culture points, population and construction time at the current and next level, e.g. 18 → 21 (+3).

## Travian QoL 1.2.4 / Night Mode 2.6.1 — 2026-11-10

- Report statistics: the **Hero XP** row shows the hero icon in the icon column.
- Night Mode: report statistics rows alternate shading, as in the vanilla theme.

## Next Settlement Calc 2.6.5 — 2026-11-10

- ETA history has an **8h** range.

## Next Settlement Calc 2.6.4 — 2026-11-10

- ETA history tooltip lists **No parties**, **With parties** and **Parties + growth**, in that order; the overlay buttons use the same names.
- Samples pinned to the chart edge no longer draw dots.

## TravAlarm 3.37 — 2026-11-10

- New alarms **Oasis respawn in 45 min** and **Beginner's protection ends**, timed from the world's starting beginner protection (base days for the world speed). An extended personal protection is not detected.

## Next Settlement Calc 2.6.3 — 2026-11-10

- ETA history: scroll over the chart to zoom the time axis, Shift+scroll to pan, double-click or **Reset zoom** to restore.
- The expand button opens the chart in its own resizable window.
- Smaller gap between the chart and the villages table.

## Next Settlement Calc 2.6.2 — 2026-11-10

- ETA history draws a smoothed curve instead of jagged steps. The tooltip still shows the raw values.

## Oasis Finder 70.4 — 2026-11-11

- Empty free oases are now recognised from the map. Their old garrison is cleared and they appear under **No animals** in **View DB**.

## Oasis Finder 70.3 — 2026-11-10

- **View DB**: the **Radius** box uses the same dark −/+ stepper as the main panel.

## Oasis Finder 70.2 — 2026-11-10

- **View DB**: removed the **Seen** column. The **Garrison** column is now **Oasis**, and the **Location** header no longer overlaps **Dist**.

## Oasis Finder 70.1 — 2026-11-10

- **View DB**: search and radius boxes keep the dark style on game pages, and column headers no longer run together.
- Removed the last-seen filter and the **Type unknown** option. Filters read **All oases**, **With animals** and **No animals**.
- The `x|y` box appears only when **From** is set to **Coordinate**.

## Travian QoL 1.2.3 — 2026-11-10

- Oasis raid reports: the defender's **Resources lost** and **Net resources** show 0, since animals cost nothing to replace.
- Oasis raid reports with the hero show a **Hero XP** row: 1 XP per crop upkeep of each animal killed.

## Next Settlement Calc 2.6.1 — 2026-11-10

- ETA history: outliers, such as the very late ETAs logged right after a server start, no longer flatten the chart. They are drawn as hollow dots on the chart edge, the axis label shows ≥ or ≤, and the trend and change ignore them.
- The tooltip no longer shows the extension version.

## Oasis Finder 70.0 — 2026-11-10

- **View DB**: search by coordinates or animal; filter by oasis type, garrison and last-seen age; choose a village or coordinate as origin and a radius; sort by any column.
- **Open N** opens the listed oases in background tabs: radius required, confirmation at 10 or more, 50 per click, tabs spaced 0.35–0.75 s apart. Tabs open only on the game world you are on.
- Detail density shows hero **xp** in place of loss and hides the XP badge beside **Send**. The badge has a "Hero XP" label in the other densities.
- Hero/Troops tabs are announced as tabs, keyboard focus stays in the open DB window, footer buttons are 28 px, and distance/time text has higher contrast.

## Next Settlement Calc 2.6.0 — 2026-11-10

- ETA history chart: **24h / 7d / 30d / All** ranges and an **ETA** or **CP/d** series. Settings are saved.
- Optional **Baseline** and **Growth** forecast overlays, hover tooltip with the sample's ETAs, CP, CP/d and version, and a dotted line at each extension version change.
- Drag across the chart to show the change and time between two samples. A least-squares trend line and per-day trend appear with at least three samples over six hours.

## TravAlarm 3.36 — 2026-11-10

- A building alarm is cleared when the build finishes early, e.g. with gold **Finish now** or a cancel. Open the village or resource view after finishing to clear it.

## TravAlarm 3.35 — 2026-11-07

- The panel shows an **Oasis respawn** countdown until the world's starting beginner protection ends (5, 3, 3, 2 or 1 days on 1x, 2x, 3x, 5x and 10x worlds). The world start date comes from the public game world calendar and is cached per world. Hover the row for the end date.
- A finished building alarm is no longer deleted when you open the game while the next level of the same building is queued (e.g. Cranny lvl 5 done, lvl 6 building). Finished alarms are only cleared after you acknowledge them.

## TravAlarm 3.33 — 2026-11-07

- Two same-named builds finishing within seconds of each other (e.g. two Cranny lvl 1) keep separate alarms. The build still running is matched to the alarm closest to its finish time, so the other alarm is no longer deleted.

## Rank Tracker 5.0.2 — 2026-11-07

- Robbers shows total raided on top and raiding excluding PvE below, labelled "raiding".
- Prod So Far puts the label before the number: "fields 17,419".

## TravAlarm 3.32 — 2026-11-07

- Sound Settings has an **All sounds** switch. It mutes every alarm sound and keeps the per-category choices for when sound is turned back on.

## TravAlarm 3.31 — 2026-11-07

- Master builder entries waiting for resources ("Start of construction in …") no longer set a building alarm.

## Rank Tracker 5.0.1 — 2026-11-07

- Prod So Far shows total production on top and field production (total minus bounty) below.

## Rank Tracker 5.0.0 — 2026-11-07

New popup, rebuilt from scratch. Data collection, history, storage and backups are unchanged; saved data, metric visibility and groups carry over.

- Each view fits the 800 × 600 popup with no scrolling. The Now and History tabs sit in the top bar.
- **Now:** average rank on a flip-digit board with tier, percentile and changes; all weekly and general rankings in one table with rank and value changes per column.
- **History:** metrics grouped by section in a sidebar beside the chart; segmented Raw / Daily peaks and Absolute / Per hour controls; Save group stores the visible metrics.
- New icon.

## Design and accessibility pass — 2026-11-05

Oasis Finder 69.6, TravAlarm 3.30, Travian QoL 1.2.2, NPC AutoMerchant 3.1.3 and Night Mode 2.6 fix contrast, keyboard access and motion in the panels they add to game pages. Layout and colours stay the same apart from the contrast fixes.

- **All five:** text that was below WCAG AA contrast is darker or lighter as needed, keyboard focus shows a visible outline, and animations and transitions stop when the system asks for reduced motion.
- **Oasis Finder:** the DB and Errors window is a labelled dialog that closes with Escape and returns focus. Icon buttons, steppers and inputs have names, small controls are 24 px, footer text is at least 10 px, and the panel stays on screen in narrow windows.
- **TravAlarm:** section headers, rings, alarm cards and sound switches work from the keyboard. Card actions also appear on keyboard focus, text is at least 10 px, buttons are 24 px, the alarm flash stays readable, and the widget fits short screens.
- **Travian QoL:** the village resource total uses the game's text colour, so it is readable in the light theme. The selected farm-list row highlight works in both themes. Loot Calculator's settings and close icons are real buttons, and its window closes with Escape. To-do actions appear on keyboard focus and its buttons are 24 px.
- **NPC AutoMerchant:** buttons, labels, the resource indicator and "needed" amounts meet contrast. Selects, copy buttons, the lock button and steppers have names. Preview amounts use thousands separators, and the pull progress message is announced.
- **Night Mode:** link, input-border and button colours meet contrast. Rules that never applied because of typos (missing class dots, `tr:`, an undefined colour, a selector list cut by a comment) now work.

## Travian QoL 1.2.1 — 2026-10-22

- **Loot Calculator** finds the lost-resources row on reports in any language, so net resources work outside English.
- Loot Calculator settings no longer lose a change to an older pending save, report tooltips show no unit count while **Show on Reports** is off, and switching to a unit with the same capacity redraws the badges.
- **Adventure sort** waits for rows that load late, sorts distances written with a decimal comma, and keeps rows that aren't adventures in place.

## NPC AutoMerchant 3.1.2 — 2026-10-21

- A hero pull started from the calculator is dropped if the hero inventory isn't reached within 30 seconds, so an abandoned pull no longer clicks Transfer the next time you open the inventory.
- **Send to Indicator** now also saves the total shortfall, so **Pull ÷4** on the marketplace works for troop calculations.
- **Pull ÷4** is hidden when the resource pool already covers the need.
- Opening another NPC dialog no longer replaces the saved amounts. An empty reading never overwrites them, and the game's or helper's own field updates can't replace amounts sent with **Send to Indicator**. Typing in the desired fields still saves.

## Rank Tracker 4.8.5 — 2026-10-21

- The 1h, 3h, D and W changes now show "-" when no saved point lies within half that window, instead of comparing against the current value or a much older point.
- Background updates no longer record the last known population as a new reading, so the population graph has gaps instead of flat lines between popup openings.

## Rank Tracker 4.8.4 — 2026-10-20

- Restoring a backup now asks first when it would delete saved data that isn't in the backup, such as another server's history. Cancel keeps everything as it was.
- Removed the unused `cookies` permission and the web-accessible `chart.js` entry; the popup still loads the chart locally.

## NPC AutoMerchant 3.1.1 — 2026-10-20

- **Pull exact amounts** and **Pull ÷4** on the marketplace indicator now open the hero transfer with the amounts shown. Previously the game subtracted the village's stock a second time, so the transfer was pre-filled too low or with 0.
- The indicator shows the saved village name as plain text.
- After a transfer from the hero inventory, the helper only returns to a page on the same game server.
- Tribe detection no longer fails on pages with SVG icons.

## Rank Tracker 4.8.3 — 2026-10-20

- An unreadable production total no longer overwrites Prod / Hour with an empty value; the value from the statistics data is kept.
- Statistics read from the page are stored only when they are numbers, so unexpected page text can't end up in history or the popup.
- A failed backup download now shows "Error: Backup failed" instead of failing silently.

## 2026-10-15

- Removed InactiveSearch Map Opener from the published extensions.

## Oasis Finder 69.5 — 2026-10-20

- **Fetch Troops**: an error page or a redirect to the login page now shows **Failed** and keeps your stored troops. Previously it saved every unit as 0 and showed "Fetched ✓".
- A map tile that fails to analyse no longer stops the tiles before it from being saved and shown, and the error is logged instead of hidden.

## Night Mode 2.5 — 2026-10-20

- Turning Night Mode off restores the game's own theme. Previously it always switched to light, overriding a player who uses the game's built-in night theme.
- A saved toggle or button color now also reaches open tabs through storage, so tabs that missed the popup's message (still loading, or restored from the back/forward cache) update too.
- The night theme stays on if the page replaces its `<body>`.
- Invalid stored button colors fall back to the game's native buttons instead of breaking them, and the popup no longer shows black or an empty favorites strip when a saved value is unreadable.
- Typing an invalid hex in the popup no longer switches native buttons to a recolor you didn't choose.
- A failed settings read is logged instead of being hidden.

## TravianQoL 1.2.0 — 2026-10-16

- Skip Ads: removed the ad queue, which started queued ads later without a click. Clicking a video-ad button while another ad plays now goes straight to the game, and any queue saved by an older version is deleted.
- Skip Ads: removed the legacy `media.oadts.com` path, which jumped to the end of the ad video. The extension no longer has access to that site. Ads always play in full at normal speed.
- Skip Ads settings: removed the unused "Min playtime" and "Video lookup poll" options. The remaining ad check interval has a minimum of 100 ms.

## TravianQoL 1.1.4 — 2026-10-16

- To-do list: saving now updates only the current village, so a second Travian tab can no longer wipe tasks you added in other villages. If saved tasks can't be read, nothing is written (previously the next add replaced every village's list). A task added right before leaving the page is no longer lost.
- Village resource totals subtract negative crop production instead of adding it.
- Village coordinates and counter-attack coordinates keep Travian's minus sign (−5 was read as 5).
- Loot calculator: one failed settings load no longer disables it until the page is reloaded.
- Skip Ads: turning the feature off now stops it from intercepting video-ad clicks and removes its "+ Queue" buttons.
- Bulk tab opening only opens Travian pages, and only for the extension's own features.

## TravAlarm 3.29 — 2026-10-16

- Background refresh cooldowns (training, warehouse, celebrations, hero, production, attack check) now persist across page loads and are shared by all tabs of a server. Moving between pages no longer fires a fresh burst of requests each time.
- Background refreshes and village switches during multi-village checks are spread further apart (village switches 1–2.3 s instead of 1.5 s), so tabs no longer send requests in bursts.

## TravAlarm 3.28 — 2026-10-16

- Fixed: the rally-point check for villages with resource alarms stopped for the rest of the page's life after its first run found nothing to check.
- Fixed: a building-queue timer without a readable value created a false "finished" alarm about 2 seconds later. The row is now skipped and its existing alarm is kept.
- Server error pages (non-OK responses) are ignored instead of being parsed, so they can no longer clear storage, training, celebration or hero alarms.
- One malformed saved alarm no longer stops TravAlarm from loading all the others.
- Alarm names from game pages (such as an attacker's village name) are shown as plain text in the widget instead of being inserted as HTML.
- `alarm.mp3` and `attack.mp3` are no longer exposed to Travian pages.

## Next Settlement Calc 2.4.0 — 2026-10-16

- Fixed: the target-reached alarm made no sound unless you had clicked in the Travian tab, and none at all with no Travian tab open. The sound now plays from an offscreen document, which the browser's autoplay policy does not block. Adds the `offscreen` permission and requires Chrome/Brave 116 or later.
- The alarm sound resumes after a browser restart until you dismiss the notification.
- `alarm.mp3` is no longer exposed to Travian pages.

## Next Settlement Calc 2.3.3 — 2026-10-16

- Removed the five-minute background refresh. CP data now refreshes only when you open the popup or click **Refresh**, plus from game pages you open yourself, so the extension makes no requests on its own.

## Next Settlement Calc 2.3.2 — 2026-10-16

- A failed forecast-log write (for example full storage) no longer fails the CP save it records.
- A failed toolbar-badge update no longer leaves a refresh stuck until the browser restarts.
- The popup's countdowns keep running if loading a server fails.
- Unexpected content-script errors are logged to the console instead of being silently dropped.
- Alarm setup on browser start runs once instead of up to three times in parallel.

## Next Settlement Calc 2.3.1 — 2026-10-15

- Renamed from CP Predictor / CP Planner to Next Settlement Calc (extension name, toolbar title and popup header).
- With several servers, the popup header shows the server picker instead of the title so server names are readable.

## TravAlarm 3.27 — 2026-10-15

- Activity check uses any input on the computer instead of input in the Travian tab, so a visible tab on a second monitor keeps refreshing while you work elsewhere. Refreshes pause after 10 minutes without input or when the screen is locked. Adds the `idle` permission.

## TravAlarm 3.26 — 2026-10-15

- Background game-data refreshes run only while the Travian tab is visible and was used in the last 10 minutes. Hidden and idle tabs make no requests.
- Rally point and granary checks for several villages run one village at a time, 1.5 s apart, instead of all at once.

## Oasis Finder 69.4 — 2026-10-15

- **Fetch Troops** loads only the rally point and smithy pages; the extra village-overview load is gone.
- Requests use the browser's normal headers; removed custom referrer/language headers and artificial delays.

## TravianQoL 1.1.3 — 2026-10-15

- Skip Ads: queued ads now play in the bottom-right corner, like directly started ads. The **Ad queue** pill sits above whichever ad is playing.

## TravianQoL 1.1.2 — 2026-10-15

- Skip Ads: hide scrollbars in the corner preview of queued ads.

## TravianQoL 1.1.1 — 2026-10-15

- Skip Ads: queued adventure bonus ads (e.g. "Reduce adventure duration") were dropped as "no longer offered" because the adventure page renders its bonus boxes with JavaScript. The queue now loads the page and waits for the box before deciding.

## TravianQoL 1.1 — 2026-10-15

- Skip Ads: mute video-feature ads, park them in a corner, keep the page usable through a same-origin game frame, and announce when the ad finishes.
- Skip Ads: add an ad queue. Clicking **Construct 25% faster** while an ad plays or while the builder is busy now queues that ad instead of being ignored; bonus boxes get a **+ Queue** button.
- Options: show only the "On refresh" tag; drop the "Hot-toggle" tag.

## Rank Tracker 4.8.2 — 2026-10-05

- Preserve reset boundaries when opening the popup; save direct page observations to history.
- Separate fresh weekly observations from cached background values; rates skip missing observations.
- Serialize snapshot/restore writes; reject older completed fetches and pin each popup to its server.
- Validate backups before writing, retain existing storage if the write fails, sort imported history, and discard derived income caches. Restore is available before login or network collection.
- Fix accidental filter handlers, repeated group handlers, stale chart loads, invalid zoom ranges, and excessive interpolation across history gaps.
- Reject unrelated statistics tables as population/weekly data, prefer fresh fields over cached values, handle JSON string braces and signed numbers, and reject pages without usable statistics.
- Correct raid-income averages across missing values and resets; publish the observation timestamp rather than the current page-load time.
- Refresh hourly production from parsed daily production, display zero general values, correct rank-tier help, and avoid caching a false playtime anchor when the oldest inbox page fails.

## Rank Tracker 4.8.1 — 2026-10-05

- Fixed reset-related negative value changes in Current comparisons (including since last open) and History tooltip, selection, and velocity calculations.
- Detect counter drops from observations instead of relying on local Monday midnight; bridge multiple observed resets and skip missing samples. Daily bounty resets are handled in History.
- Preserve pre-reset history within the deduplication window and keep valid zero raid values instead of replacing them with legacy values.
- Existing history is handled on display; no data reset is required. Unobserved gains cannot be reconstructed.

## Night Mode 2.4 — 2026-10-04

- Darkened the alliance "Contribute resources" header and box outline.

## Night Mode 2.3 — 2026-10-04

- Darkened the alliance bonus section headers and the box outlines.

## Night Mode 2.2 — 2026-10-04

- Redrew the alliance bonus level markers as rings on the dark track for every state: unreached, reached, complete, inactive and upgrading. In 2.1 they still showed grey boxes.
- Dimmed the inactive bonus bar fill.

## Night Mode 2.1 — 2026-10-04

- Darkened the unreached level markers and bar outline on the alliance bonus page.
- Darkened your own row in the alliance bonus top-5 contributor tables.

## Travian QoL 1.0 — 2026-10-04

- Updated the manifest and documentation version from 0.1.0 to 1.0.

## Initial community beta — 2026-10-04

- Published the eight currently enabled extensions as independent unpacked packages.
- Added installation, feature guides, sample-data screenshots, issue templates, and Discord contact `luckimikey`.
- Included the recent TravAlarm village-navigation fix.
- Included oasis farm-list sorting by bonus type, then distance within the same type.
- Included QoL's right-click action to open selected farm targets in background tabs.

Version numbers are retained from the installed manifests. Future changes should identify which extension changed.
