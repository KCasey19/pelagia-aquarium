# Pelagia Aquarium

[Explore Pelagia Aquarium](https://kcasey19.github.io/pelagia-aquarium/)

A first-person, walk-through aquarium for desktop and touch browsers with WebGL 2. Use a hardware-accelerated browser for smooth swimming and camera motion.

## Run the project

Install Node.js 20 or newer. Run `npm ci` and `npm start`. Open the server on port 3000. The PORT environment variable overrides the default.

Run `npm run build` to put the static app in `dist/`. The build also makes `dist/Pelagia.html`, a self-contained edition with textures, fonts and the field guide embedded. Visitors can download this from **How to explore** on the hosted version.

## GitHub Pages

The `main` branch contains the source. GitHub Pages serves the root of `gh-pages`. The app uses relative URLs so it works at `/pelagia-aquarium/` and offline.

To publish an update, run `node tests/lounge.mjs` and `npm run build` from `main`. Copy the contents of `dist/` to the root of a checkout of `gh-pages`, keep the empty `.nojekyll` file, then commit and push the changes to that branch.

## Languages

Choose the globe in the upper right to switch between English, 繁體中文, 简体中文, 日本語, 한국어, Español and Français. The first visit follows your browser's preferred languages and defaults to English. Your selection stays on this device when local storage is available.

The offline edition includes all translations. To update the controls, help or fish profiles, edit the dictionaries in `src/locales/` and run `node tests/languages.mjs` with Node.js 20.10 or later.

## Explore

- You start on the flat landing beside the automatic Ocean Lounge door. Walk forward to enter, or turn around to climb the stairs to Zone 1.
- Walk with WASD or the arrow keys. Hold Shift for a quicker pace. On a phone, drag from the lower-left area to walk. The control is invisible and starts wherever you place your thumb in that area.
- Drag with a mouse or swipe elsewhere on the screen to look in any direction. Q and E turn. R or the target button faces forward.
- Walk through the three tunnel zones or use the chevrons beside the current zone to switch among all four locations.
- Choose the sofa icon for Ocean Lounge. You arrive standing in the center of the room facing the aquarium, with the sofa behind you. Choose Sit down or press F to sit. The camera keeps the same field of view as you sit or stand. Drag or swipe to look up to 63° above the horizon. While seated, the arrow keys also tilt the view and turn it 60° to either side. The glass is on the front wall only. The controls fade away after 4.5 seconds. Move the pointer or touch the screen to bring them back. Choose Stand up or press F to walk again. Use the arch icon to return to your last tunnel zone.
- From the sofa, look between the two rocky peaks for a sunken pirate ship turned slightly toward your right. Its bow lies partly buried in sand. Walk along the glass to see the torn sails, bare wooden planks and yellow tangs swimming through the damaged hull.
- To walk from Ocean Lounge to Coral Reef, face the tank, turn left and approach the automatic door. Cross the lower landing, climb 20 steps and follow the glass passage to the tunnel. To return, look behind you on the left at the Zone 1 starting point and follow the Ocean Lounge sign.
- Select a fish to identify it. G opens the field guide. H opens help. Escape closes a panel.
- M toggles ambient water audio. Space pauses or resumes the underwater animation when the view has focus.

## Project layout

- `src/app.js` sets up rendering, first-person travel and camera limits.
- `src/world.js` contains the looping path, geometry utilities, water and light shaders.
- `src/tunnel.js`, `src/reef.js` and `src/life.js` build the tunnel, habitats and animated species.
- `src/interior.js` models the Ocean Lounge, and `src/gallery.js` animates its panoramic tank.
- `src/shipwreck.js` builds the galleon, rigging, sails and bubbles. Run `node tests/wreck.mjs` to check placement, framing and fish paths.
- `src/cliff.js` forms the rock face around the back and sides of the lounge tank.
- `src/lounge-layout.js` defines the lounge dimensions, walking boundaries and seated camera. Run `node tests/lounge.mjs` to check the camera and lighting across screen shapes.
- `src/passage-layout.js` and `src/passage.js` connect the lounge and the tunnel. Run `node tests/passage.mjs` to check the stairs and doorway.
- `src/interface.js` and `src/audio.js` handle input, species information and synthesized sound.
- `public/` contains interface assets, local textures and licenses. See `public/credits.txt`.
