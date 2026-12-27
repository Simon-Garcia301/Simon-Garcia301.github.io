---
layout: case-study
order: 2
title: "DIW Lab Suite"
discipline: Research software
status: Implemented tools
references_required: false
takeaway: Bring toolpath visualization, line-width measurement, cross-section segmentation, and surface analysis into one laboratory workspace.
description: "Research software for inspecting direct ink writing toolpaths and analyzing printed features using microscopy."
skills:
  - Direct ink writing
  - G-code / AeroScript parsing
  - Python / NumPy / OpenCV
  - Image segmentation
  - Matplotlib
  - Research software development
main-image: cross-section-contour.png
main-image-alt: "DIW Lab Suite view comparing the original microscopy image with a segmented cross-section contour."
main-image-caption: "Cross-section analysis output from our DIW microscopy workflow."
---

<section class="story case-opening">
  <div class="intro">
    <p class="discipline">Lee Research Group · Research software</p>
    <h1>{{ page.title }}</h1>
    <p>In direct ink writing, the programmed nozzle path is only part of the story. We also need to measure the geometry and consistency of the material that was actually printed.</p>
    <p>I developed a Python desktop suite to connect these tasks in one laboratory workspace and co-developed the calibrated line-width measurement workflow with a research partner.</p>
  </div>
  <div class="diw-evidence diw-hero-pair">
    <figure class="case-figure">
      <img src="../cross-section-source-view.png" alt="Original microscopy view of a printed DIW cross-section" width="345" height="382">
      <figcaption>Source micrograph</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../cross-section-accepted-view.png" alt="Accepted contour of the same cross-section" width="347" height="382">
      <figcaption>Accepted contour</figcaption>
    </figure>
  </div>
</section>

<section class="case-facts" aria-label="Project at a glance">
  <div><span>Contribution</span><strong>Python software</strong><p>Research and image-analysis workflows</p></div>
  <div><span>Featured scope</span><strong>4 workflows</strong><p>Toolpaths, width, cross-sections, surface analysis</p></div>
  <div><span>Outputs</span><strong>Reviewable results</strong><p>Plots, contours and quantitative profiles</p></div>
</section>

<section class="story diw-module">
  <div class="intro">
    <h2>Inspect the print path before fabrication</h2>
    <p>The G-code converter and visualizer parses Aerotech nozzle paths and displays movement in two or three dimensions. The operator can inspect individual layers, compare the programmed geometry, and review the motion summary before printing.</p>
    <p>The workspace also includes an AeroPath G-code generation interface for STL files, images and demonstration geometries. The views below show the converter and visualizer in use.</p>
  </div>
  <div class="diw-evidence">
    <figure class="case-figure">
      <img src="../toolpath-2d.png" alt="Application visualization panel showing a double-wall star toolpath in a 2D top view at layer 2" width="995" height="814" loading="lazy">
      <figcaption>2D view of the star toolpath at layer 2 (Z = 0.2 mm).</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../toolpath-3d.png" alt="Application visualization panel showing stacked star-shaped toolpaths in a three-dimensional plot" width="995" height="814" loading="lazy">
      <figcaption>3D view of the same program showing the complete layer stack.</figcaption>
    </figure>
  </div>
</section>

<section class="story diw-module">
  <div class="intro">
    <h2>Measure the printed line width</h2>
    <p>I co-developed the image-analysis workflow to measure line width from calibrated microscopy images. Thresholding and edge tracking identify both boundaries along the print, and overlapping images can be stitched into a continuous measurement profile.</p>
    <p>The tool reports width variation, mean, standard deviation, classical and robust coefficients of variation (CV), and exports measurements for further analysis.</p>
  </div>
  <div class="diw-evidence diw-evidence-wide-right">
    <figure class="case-figure">
      <img src="../line-width-edge-overlay.png" alt="Microscopy analysis image of a printed line with both detected boundaries marked in red" loading="lazy" decoding="async">
      <figcaption>Detected line boundaries traced in red on the microscopy image.</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../line-width-profile.png" alt="Measured line width in millimeters plotted against position along the line, with mean and variation markers" loading="lazy" decoding="async">
      <figcaption>Measured width profile across five images.</figcaption>
    </figure>
  </div>
</section>

<section class="story diw-module">
  <div class="intro">
    <h2>Analyze the printed cross-section</h2>
    <p>Cross-section analysis helps characterize the geometry of deposited material beyond its top-view width. The workflow uses annotated microscopy images to distinguish the printed feature from its surroundings, extract a contour, and review the resulting boundary.</p>
    <p>This makes the selected cross-sectional geometry visible and reviewable rather than treating the measurement as a black box.</p>
  </div>
  <div class="diw-evidence">
    <figure class="case-figure">
      <img src="../cross-section-annotated.png" alt="Cross-section micrograph with foreground and background annotation strokes" width="728" height="469" loading="lazy" decoding="async">
      <figcaption>Mark the printed material and surrounding background.</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../cross-section-extracted.png" alt="Extracted boundary of the annotated cross-section" width="726" height="463" loading="lazy" decoding="async">
      <figcaption>Extract the cross-sectional contour.</figcaption>
    </figure>
  </div>
  <div class="diw-evidence diw-review-grid" aria-label="Boundary review on a second specimen">
    <figure class="case-figure">
      <img src="../cross-section-review-annotated.png" alt="Second specimen with segmentation annotations" width="221" height="336" loading="lazy" decoding="async">
      <figcaption>Annotated specimen</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../cross-section-review-contour.png" alt="Reviewed segmentation contour for the second specimen" width="202" height="337" loading="lazy" decoding="async">
      <figcaption>Accepted contour</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../cross-section-review-plot.png" alt="Reviewed cross-section boundary plotted in micrometers" width="194" height="337" loading="lazy" decoding="async">
      <figcaption>Boundary in micrometers</figcaption>
    </figure>
  </div>
</section>

<section class="story diw-module">
  <div class="diw-evidence diw-surface-intro">
    <div class="intro">
      <h2>Characterize the printed surface</h2>
      <p>Optical microscopy reveals differences in the appearance of the printed surface, but pixel brightness alone does not quantify height. The surface-analysis workflow examines scalar height data separately to study the cross-line profile, center and shoulder regions, along-line variation and interior texture.</p>
    </div>
    <figure class="case-figure">
      <img src="../surface-microscopy.jpg" alt="Optical microscopy view of a dark printed track with irregular bright regions along the center" loading="lazy" decoding="async">
      <figcaption>Optical view of surface variations.</figcaption>
    </figure>
  </div>
  <div class="diw-evidence diw-topography-grid">
    <figure class="case-figure">
      <img src="../surface-height-map.png" alt="Provisional leveled scalar-height map of the printed track" width="889" height="569" loading="lazy" decoding="async">
      <figcaption>Leveled height map</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../surface-cross-line-profile.png" alt="Example cross-line height profile with center and shoulder regions" width="864" height="569" loading="lazy" decoding="async">
      <figcaption>Cross-line height profile</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../surface-along-line-variation.png" alt="Area proxy plotted along the printed track" width="889" height="568" loading="lazy" decoding="async">
      <figcaption>Along-line area proxy</figcaption>
    </figure>
    <figure class="case-figure">
      <img src="../surface-texture-residual.png" alt="Filtered interior texture residual map of the printed track" width="864" height="568" loading="lazy" decoding="async">
      <figcaption>Filtered texture residual</figcaption>
    </figure>
  </div>
</section>
