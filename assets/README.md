# Project SVG assets

## Overview identity

`human-origins-mark.svg` is an original, editable outline icon: a human profile containing a branching lineage motif. It follows the Learning Labs icon construction (44px height, 2px lines, pale foreground and Signal accent). It is a navigation/identity mark, not a reconstruction of a fossil or a scientific diagram. `human-origins-favicon.svg` places the same mark on a dark square for browser tabs. Both are covered by the project's GPL v2.0 license.

## Vendored world map

**File:** `world-natural-earth-110m.svg`. **Source:** Natural Earth, 1:110m Land, original GeoJSON `ne_110m_land.geojson` from [nvkelso/natural-earth-vector](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson), retrieved November 22, 2026.

**License: Public Domain**, not CC BY. [Official Natural Earth Terms of Use](https://www.naturalearthdata.com/about/terms-of-use/). Free modification, redistribution and commercial use. Optional attribution: *Made with Natural Earth.*

**Derivation:** 127 land polygons, adapted to SVG, coordinate rounding to 0.1 user units, basic fill and stroke; equirectangular Plate Carrée projection, viewBox 960×480, longitude -180…180 and latitude +90…-90. No external data, scripts, fonts or dependencies.

**Site markers:** `human-labs-more.js` holds approximate real latitudes and longitudes; geographic projection is applied consistently. Neighbouring Lomekwi 3 / Omo I pins receive small display offsets, with leader lines to their true projected anchors.

**Important:** These are **modern coastlines**, not an attempted reconstruction of Pliocene or Pleistocene geography. Optional migration relationships and genetic exchange are explicitly conceptual, not verified itineraries or geographic event coordinates. Natural Earth source data remain public domain independently of the project's GPL v2.0 code license.

**Genetic-exchange overlay:** An independent labeled schematic inset inside the SVG shows Homo sapiens, Neanderthal and Denisova-related ancestral populations. Two orange curves connect **named population nodes**, not locations on the world map. The model expresses genome-supported admixture in the histories of these groups. It does **not** locate encounters, imply travel routes or represent a complete population graph.
