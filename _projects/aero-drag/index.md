---
layout: case-study
order: 4
title: "Vehicle Wind Tunnel"
discipline: Computational fluid dynamics
references_required: false
description: "A CFD study comparing simulated aerodynamic drag with open and closed vehicle windows across five airflow speeds."
skills:
  - Computational fluid dynamics
  - SimFlow / OpenFOAM
  - Blender / ParaView
  - Python / Matplotlib / Excel
  - Uncertainty analysis
main-image: drag-cfd-contour-main.png
main-image-alt: "Velocity-magnitude contour around the vehicle geometry in a simulated wind tunnel."
main-image-caption: "Simulated airflow around the vehicle."
---

<section class="story case-opening">
  <div class="intro">
    <p class="discipline">CFD study &middot; 2025</p>
    <h1>{{ page.title }}</h1>
    <p>Opening a car's windows changes the way air flows around the body and through the cabin. I wanted to understand how that change affected aerodynamic drag as speed increased.</p>
    <p>I used a virtual wind tunnel to compare two configurations of the same 2020 Hyundai Santa Fe model: open windows and closed windows.</p>
  </div>
  <figure class="case-figure">
    <img src="../drag-cfd-contour-main.png" alt="Simulated velocity-magnitude contour around a Hyundai Santa Fe model, including the wake behind the vehicle" width="1920" height="1080">
    <figcaption>CFD velocity field showing airflow around the vehicle and its wake.</figcaption>
  </figure>
</section>

<section class="case-facts" aria-label="Project at a glance">
  <div><span>Geometry</span><strong>2 models</strong><p>Open and closed windows</p></div>
  <div><span>Simulation</span><strong>30 runs</strong><p>Five speeds and three iteration counts</p></div>
  <div><span>Tools</span><strong>OpenFOAM</strong><p>SimFlow, Blender and ParaView</p></div>
</section>

<section class="story diw-module">
  <div class="intro">
    <h2>Preparing the vehicle geometry</h2>
    <p>I modified an imported vehicle model in Blender to create two matched geometries. Opening the side windows exposed the cabin, making it possible to compare the two configurations without changing the overall vehicle body.</p>
  </div>
  <div class="diw-evidence">
    <figure class="case-figure">
      <img src="../car-model-closed-windows.png" alt="Closed-window Hyundai Santa Fe geometry in Blender" width="897" height="499" loading="lazy">
      <figcaption><strong>Closed windows.</strong> The cabin remains enclosed.</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../car-model-open-windows.png" alt="Open-window Hyundai Santa Fe geometry in Blender with visible seats inside the cabin" width="830" height="490" loading="lazy">
      <figcaption><strong>Open windows.</strong> Openings expose the interior to the surrounding airflow.</figcaption>
    </figure>
  </div>
</section>

<section class="story diw-module">
  <div class="intro">
    <h2>Setting up the virtual wind tunnel</h2>
    <p>I ran incompressible-flow simulations in SimFlow using OpenFOAM, varied the inlet speed, and compared three solver iteration counts to examine numerical sensitivity.</p>
  </div>
  <div class="diw-evidence">
    <figure class="case-figure">
      <img src="../frontal-area-measurement.png" alt="Front orthographic view of the vehicle in Blender with width and height dimensions for the approximate frontal rectangle" width="1490" height="694" loading="lazy">
      <figcaption>Approximate frontal reference area estimated from the bounding width and height.</figcaption>
    </figure>
    <div class="table-scroll" role="region" aria-label="Virtual wind tunnel setup" tabindex="0">
      <table>
        <thead><tr><th scope="col">Simulation parameter</th><th scope="col">Setup</th></tr></thead>
        <tbody>
          <tr><th scope="row">Airflow speed</th><td>5, 10, 20, 30, 40 m/s</td></tr>
          <tr><th scope="row">Turbulence model</th><td>k-&omega; SST</td></tr>
          <tr><th scope="row">Boundaries</th><td>Moving ground; no-slip vehicle</td></tr>
          <tr><th scope="row">Iteration checks</th><td>500, 1,000, 1,500</td></tr>
          <tr><th scope="row">Post-processing</th><td>ParaView, Excel, Python</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="story diw-module">
  <div class="intro">
    <h2>Comparing aerodynamic drag</h2>
    <p>The simulated drag increased with speed, and the reported results showed greater drag with open windows at every tested speed. At the highest tested speed, the difference corresponds to approximately 1.57 kW of additional aerodynamic power.</p>
  </div>
  <div class="diw-evidence">
    <figure class="case-figure">
      <img src="../graph-drag-force-vs-velocity.png" alt="Closed-window simulated drag force increasing from 5 to 40 metres per second, with uncertainty bars" width="1000" height="600" loading="lazy">
      <figcaption>Drag force versus airflow speed for the closed-window configuration.</figcaption>
    </figure>
    <div class="module-panel">
      <p class="section-kicker">Comparison at 40 m/s</p>
      <div class="table-scroll" role="region" aria-label="Reported drag and power comparison at 40 metres per second" tabindex="0">
        <table>
          <thead><tr><th scope="col">Windows</th><th scope="col">Drag (N)</th><th scope="col">Power (kW)</th></tr></thead>
          <tbody>
            <tr><th scope="row">Closed</th><td>1,057</td><td>42.27</td></tr>
            <tr><th scope="row">Open</th><td>1,096</td><td>43.84</td></tr>
          </tbody>
        </table>
      </div>
      <dl><dt>Additional aerodynamic power</dt><dd>1.57 kW</dd></dl>
    </div>
  </div>
</section>

<section class="case-detail">
  <h2>What the simulations tell us</h2>
  <p>The virtual wind tunnel connects a change in vehicle geometry to a difference in simulated drag. It also illustrates why increasing speed makes aerodynamic power demand especially important.</p>
  <p>These are computational results, not physical wind-tunnel measurements. Simplified underbody geometry, stationary wheels, and idealized flow limit real-world interpretation. Further work could refine the mesh, include rotating wheels, and separately evaluate air-conditioning energy use.</p>
</section>
