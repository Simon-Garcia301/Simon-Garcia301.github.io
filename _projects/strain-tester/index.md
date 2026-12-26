---
layout: strain-tester
order: 1
title: Strain Tester
description: I designed a 3D-printed adapter that uses the Aerotech printer’s Z axis to stretch wearable sensors while we measure their electrical response.
skills:
  - Mechanical design
  - CAD
  - FDM printing
main-image: figures_3d/F01_assembled_fixture.png
main-image-alt: Assembled strain tester with teal carriers and two gray clamp caps
---

<section class="story">
    <div class="intro">
        <p class="discipline">Lee Research Group</p>
        <h1>{{ page.title }}</h1>
        <p>After we optimized the printing process for our wearable sensors, we wanted to know how their electrical signals changed as we stretched them.</p>
        <p>To improve the sensors’ electrical performance, we needed to apply a known amount of strain and measure the signal at each step.</p>
    </div>
    <figure class="photos">
        <img src="../sensor-rectangular.webp" alt="Printed sensor with a repeating rectangular pattern on a transparent sheet">
        <img src="../sensor-curved.webp" alt="Printed sensor with a repeating curved pattern on a transparent sheet">
        <figcaption>Two wearable sensor designs we printed in the lab.</figcaption>
    </figure>
</section>

<section class="story solution">
    <div class="intro">
        <h2>Using the printer’s Z axis</h2>
        <p>Conventional tensile testers are bulky and often designed for stiff materials. Our sensors were small and flexible, and we already had a way to control motion precisely in the lab.</p>
        <p>I designed a 3D-printed adapter for our Aerotech system. The lower grip stays fixed while the Z axis lifts the upper grip, stretching the sensor between them.</p>
    </div>
    <figure class="photos">
        <img src="../printed-grip.webp" alt="White 3D-printed upper grip with a slotted clamp and four fasteners" loading="lazy">
        <img src="../aerotech-fixture.webp" alt="Upper and lower grips mounted on the Aerotech system with a sensor hanging from the upper grip" loading="lazy">
        <figcaption>The first printed upper grip and the prototype mounted on the Aerotech system.</figcaption>
    </figure>
</section>

<section id="manufacturing" class="story manufacturing">
    <div class="intro">
        <h2>FDM printing and redesign</h2>
        <p>I printed the prototype in PLA on my Creality K1 Max using fused deposition modeling (FDM). The grips fit the Aerotech system and held the sensor in alignment, but the first upper carrier broke.</p>
        <p>I went back to the CAD model and found a sharp corner where the mounting wall met the neck. The two features overlapped by only 1 mm. I wanted to strengthen that joint while keeping the fit I had already tested.</p>
        <p>I added a fillet at the corner and two 45° ribs under the neck. The ribs need no extra print supports. I checked the revised assembly in CAD to confirm that the mounting and gripping surfaces stayed in place.</p>
    </div>
    <figure class="print-photo">
        <img src="../k1-max.webp" alt="White fixture parts being printed on the build plate of a Creality K1 Max" loading="lazy" width="1200" height="1594">
        <figcaption>Printing the prototype on my Creality K1 Max.</figcaption>
    </figure>
    <div class="comparison">
        <figure>
            <img src="../figures_3d/F17_original_top_rear.png" alt="Rear of the original upper carrier with a sharp corner at the base of the mounting wall" loading="lazy">
            <figcaption><strong>Original carrier</strong>The mounting wall was 4 mm thick where it joined the neck.</figcaption>
        </figure>
        <figure>
            <img src="../figures_3d/P01_top_carrier_rear.png" alt="Rear of the redesigned upper carrier with the added fillet highlighted in amber" loading="lazy">
            <figcaption><strong>Reinforced carrier</strong>A 6 mm radius fillet, shown in amber, increased the thickness at the joint to 10 mm.</figcaption>
        </figure>
    </div>
</section>
