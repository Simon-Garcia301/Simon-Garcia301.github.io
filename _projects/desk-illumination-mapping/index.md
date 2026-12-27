---
layout: case-study
order: 5
title: "Mapping Desk Illumination"
discipline: Mathematical modeling
references_required: false
description: "An exploration of how a desk lamp illuminates a work surface using spatial geometry and a lux heatmap."
skills:
  - Mathematical modeling
  - Spatial geometry
  - Data visualization
main-image: illumination-heatmap.png
main-image-alt: "Heatmap showing the distribution of illuminance across the desk, with values labeled in lux."
main-image-caption: "Spatial distribution of illuminance across the desk."
---

<section class="story case-opening">
  <div class="intro">
    <p class="discipline">Mathematical modeling</p>
    <h1>{{ page.title }}</h1>
    <p>How does the position of a lamp affect the amount of light reaching different parts of a desk?</p>
    <p>I explored this question by representing the working surface as a coordinate grid, relating the distance from the lamp to illuminance, and mapping the spatial variation across the desk.</p>
  </div>
  <figure class="case-figure">
    <img src="../desk-render.png" alt="Three-dimensional desk and lamp geometry with the work area outlined in green and a vertical line marking the light position" width="466" height="262">
    <figcaption>Desk geometry: the green outline defines the modeled work area.</figcaption>
  </figure>
</section>

<section class="case-facts" aria-label="Project at a glance">
  <div><span>Approach</span><strong>Spatial model</strong><p>Represent the desk as a plane.</p></div>
  <div><span>Physics</span><strong>Light falloff</strong><p>Relate illuminance to lamp distance.</p></div>
  <div><span>Output</span><strong>Lux heatmap</strong><p>Visualize the illumination pattern.</p></div>
</section>

<section class="story">
  <div class="intro">
    <h2>Modeling the work surface</h2>
    <p>I used a coordinate system to relate each location on the desk to the position of the light source. The initial model used an inverse-square distance relationship as a simplified description of how light falls off.</p>
    <p>The spatial representation made it possible to visualize brighter and darker regions instead of treating the desk as uniformly illuminated.</p>
  </div>
  <figure class="case-figure">
    <img src="../light-position-map.png" alt="Grayscale work-area grid with a black square marking the modeled light position and brighter shading nearby" width="907" height="520" loading="lazy">
    <figcaption>The light position placed on a two-dimensional work-area grid.</figcaption>
  </figure>
</section>

<section class="case-detail">
  <h2>From geometry to a heatmap</h2>
  <p>The model connects the lamp position and desk coordinates to a spatial representation of illuminance. The heatmap provides a direct way to inspect the pattern across the work surface.</p>
  <div class="table-scroll" role="region" aria-label="Illumination modeling workflow" tabindex="0">
    <table>
      <thead><tr><th scope="col">Model component</th><th scope="col">Purpose</th></tr></thead>
      <tbody>
        <tr><th scope="row">Desk coordinates</th><td>Locate points across the working surface.</td></tr>
        <tr><th scope="row">Lamp position and distance</th><td>Describe the geometry of the light source relative to those points.</td></tr>
        <tr><th scope="row">Inverse-square relationship</th><td>Approximate the effect of distance on light intensity.</td></tr>
        <tr><th scope="row">Python visualization</th><td>Display the spatial distribution in an interpretable grid.</td></tr>
      </tbody>
    </table>
  </div>
  <figure class="case-figure">
    <img src="../illumination-heatmap.png" alt="Illuminance heatmap in lux, with the brightest region near the upper center and lower values toward the edges" width="1260" height="732" loading="lazy">
    <figcaption>Illuminance distribution shown in the original project visualization. Warmer colors correspond to higher values.</figcaption>
  </figure>
</section>

<section class="case-detail">
  <h2>What the map shows</h2>
  <p>The heatmap makes the nonuniform illumination visible: higher values cluster near the light source, while darker regions appear toward the edges of the working area.</p>
  <p>The map is useful for exploring the relationship between lamp position and desk lighting. A quantitative validation would require the original measurement dataset and a desk-plane illumination model accounting for the angle of incidence.</p>
</section>
