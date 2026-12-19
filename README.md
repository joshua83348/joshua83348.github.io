# stumpys.net

Website for Stumpy's Tree and Land Services (GitHub Pages, custom domain in CNAME).

- index.html: home page (tree removal focus)
- tree-removal.html: tree removal service page
- pricer.html: stump grinding estimator (same pricing formula as before)
- css/site.css, js/site.js: shared styles and form script (Formspree)
- img/: logo.png (600 px mascot logo, from Canva "LOGO Google - Green"), logo-160.png (header), og.jpg social preview
- favicon.png, apple-touch-icon.png: browser and phone icons
- 404.html, robots.txt, sitemap.xml

To add job photos: put JPGs in img/ and un-comment the "Recent jobs" section in index.html.

## Hero video (coming)
The homepage hero has a spot for a looping lift video. When it's ready:
1. Save it as `video/hero.mp4` (and `video/hero.webm` if exported), plus a still frame as `img/hero.jpg`.
2. In `index.html`, uncomment the `<video class="hero-video">` block in the hero and delete the `<svg class="scene">` illustration.
Target: 10 to 20 second seamless loop, landscape 16:9 at 1920x1080 (keep the action in the middle so phones can crop it), no sound, MP4 (H.264) under about 5 MB.

## Dec 19 update
- Hero shows the Stumpy's logo with its green background removed (img/logo-hero.png, made from the Canva "LOGO Google - Green" export, not redrawn).
- Service cards use the character cut from the same logo (img/stumpy.png).
- About us photo: img/team.jpg (Joshua McGuire and Rashaud Goodwin with the CMC 72HD; location data stripped).
- The top description matches the Google Business Profile description; change both together.
