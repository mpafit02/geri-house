# Geri house

Interactive 3D model, floor plans, architecture details and cost breakdown of a planned house in Geri, Nicosia.

It is a static site with no build step and no outside requests. Open `index.html` through any web server.

- `js/house.js`, `js/alt.js`, `js/alt2.js`, `js/alt3.js`, `js/alt4.js`, `js/villa-f.js`, `js/villa-f2.js`, `js/villa-f3.js`, `js/villa-f4.js`, `js/villa-f5.js`, `js/villa-cool.js`, `js/villa-d.js`: the house data for the original villa, versions A, B, C, E, F, F2, F3, F4 and F5, and plan D. `js/styles.js` turns version E into the Gaudí and American houses, and `js/styles-scene.js` holds their roofs, columns and finishes. The plans, the 3D model and the schedules are all drawn from it.
- `js/plot.js` holds the shape of the real plot, the road side, north, and the position of the sun for any day and hour. Every version except D and F stands on this plot.
- `js/gains.js`, `js/thermal.js` and the part "temperature colours" in `js/scene.js` make the temperature layer: sun through the glass of each room, an estimate of the room temperatures, and the colours.
- `js/heat-data.js` and `js/sun.js` hold the heat through the glass of version F5 and the page section about it. The figures come from rays traced through the 3D model for a clear sky.
- `js/villa-cool.js` holds the cooling of versions F4 and F5: the 3D model, the cooling plans and the cooling tables read the same list.
- `js/alt3.js` also holds the light strips of version C. The 3D view, the lighting plans and the lighting table read the same list.
- `js/scene.js`, `js/villa-d-scene.js`, `js/lux.js`: 3D model, materials, walking and camera.
- `js/plans.js`, `js/costs.js`, `js/details.js`, `js/app.js`: plan viewer, costs, texts and page controls.
- `js/cost-data.js`: the cost lines, encrypted. The page opens them with a password.
- `downloads/`: PDF and DXF files.

Links can point to a version, room and angle, for example `#v/b/ground/kitchen/2`.

Concept design only. Sizes are estimated from photos and are not for construction.

Uses three.js (MIT) and the Hanken Grotesk font (SIL Open Font License).
