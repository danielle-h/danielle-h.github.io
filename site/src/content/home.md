---
# The home page. Edit the text below freely; the layout lives in src/pages/index.astro.
# Sections are listed in the order they appear on the page.
# Text with a colon (:) or starting with a quote must stay inside "double quotes".

description: Projects, tools, videos, and posts by Danielle Honigstein

# ── Top of the page. heading, text: over the growing vines. label, hire: in the strip just below. vinesCaption: bottom of the vines ──
hero:
  label: Programmer · Physicist · Musician · Digital artist
  heading: Welcome!
  text: "This is where I keep the things I make with code for fun: games, free tools, sketches, music and posts."
  hire: "Looking to hire me? My freelance work is at Honey & Stone: apps, research software, and integrated systems."
  vinesCaption: "A p5.js sketch of growing vines. Hypnotizing, isn't it?"

# ── Apps & games ──
apps:
  label: Apps & games
  heading: Try them out
  items:
    - title: Auto Traveler's Prayer
      text: Reads the traveler's prayer (tefilat haderech) aloud at the time you choose, so drivers never have to stop the car to say it. Android only.
      image: /assets/images/tefilat.png
      url: https://play.google.com/store/apps/details?id=com.honeystone.tefilat_haderech
    - title: Space Short
      text: 10 levels. Two bosses. No distractions. Can you beat it? Playable in the browser.
      image: /assets/images/space-short-screenshot-1-crop.png
      url: space-short

# ── Online tools ──
tools:
  label: Online tools
  heading: Small tools, free to use
  items:
    - title: Int 2 Byte Array
      text: Convert int to byte array and vice versa.
      image: /assets/images/int2bytearray.png
      url: int-array-converter
    - title: Reverser
      text: A simple tool that reverses multi line text line by line.
      image: /assets/images/reverser-screenshot.jpg
      url: reverser

# ── Sketches ──
sketches:
  label: Generative art
  heading: p5.js sketches
  text: "All my sketches are free for personal and commercial use with attribution. You can embed them in your own site, or use them as a screensaver."
  link: All sketches and their settings →

# ── Photography ──
# where: adobe (paid) or pixabay (free). The image files are small web copies in public/assets/images/photos/.
photos:
  label: Photography
  heading: I also take photos
  text: "Some are free to use on Pixabay, others can be licensed on Adobe Stock."
  pixabay: https://pixabay.com/users/dhonig-6088952/
  adobe: https://stock.adobe.com/il/contributor/213709630/Danielle-H
  items:
    - title: Damselfly on a rock
      image: /assets/images/photos/damselfly.webp
      where: adobe
      url: https://stock.adobe.com/il/images/orange-winged-damselfly-with-green-body-perched-on-a-rock-in-a-sunny-stream-close-up/2253313057
    - title: Lupines
      image: /assets/images/photos/lupines.webp
      where: pixabay
      url: https://pixabay.com/photos/spring-nature-lupines-purple-10169348/
    - title: Storm clouds at sunset
      image: /assets/images/photos/sunset.webp
      where: adobe
      url: https://stock.adobe.com/il/images/dramatic-orange-sunset-sky-with-dark-storm-clouds-over-a-calm-tropical-sea-island-and-boulder-silhouettes-on-the-horizon/2245722195
    - title: Bulbul on a branch
      image: /assets/images/photos/bulbul.webp
      where: pixabay
      url: https://pixabay.com/photos/bird-branch-nature-bulbul-leaves-8413775/
    - title: Halberd fern
      image: /assets/images/photos/fern.webp
      where: adobe
      url: https://stock.adobe.com/il/images/halberd-fern-frond-with-raised-bumps-of-sori-on-the-upper-surface-tectaria-against-a-dark-forest-background/2266433969
    - title: Plumbago
      image: /assets/images/photos/plumbago.webp
      where: pixabay
      url: https://pixabay.com/photos/blue-circle-ring-nature-plumbago-8413774/
    - title: Blue hour on the beach
      image: /assets/images/photos/bluehour.webp
      where: adobe
      url: https://stock.adobe.com/il/images/calm-blue-hour-seascape-with-pastel-pink-and-blue-clouds-granite-boulders-on-a-tropical-beach-and-a-distant-island/2245721719
    - title: Droplets on a stem
      image: /assets/images/photos/droplets.webp
      where: pixabay
      url: https://pixabay.com/photos/water-nature-droplet-leaves-fresh-9539556/
    - title: Nature reclaiming metal
      image: /assets/images/photos/spring.webp
      where: adobe
      url: https://stock.adobe.com/il/images/rusty-coiled-wire-spring-overgrown-by-a-broken-tree-branch-nature-reclaiming-metal-dark-forest-background/2266434031

# ── Music ──
music:
  label: Music
  heading: I also sing and play the piano
  text: "My new music is on my music channel on YouTube. Older songs are on my main YouTube page, some of them with visuals I coded in Processing."
  musicChannel: https://www.youtube.com/@DanielleHonigsteinMusic
  mainChannel: https://www.youtube.com/@daniellehonigstein3903
  # Two rows of videos: newest first, then earlier songs. text is optional.
  newLabel: New
  videos:
    - title: Believer
      text: Imagine Dragons cover.
      id: H_Q2MuM22g0
    - title: Toxic
      text: Cover.
      id: qAp6vebMwUU
    - title: מענה קולי
      text: Cover of HaChatzer HaAchorit.
      id: x5eAtjcLq5g
  olderLabel: Earlier songs
  older:
    - title: Nothing Else Matters
      text: "Piano cover. This unites some of my favorite subjects: Singing, piano, Metallica, and programming (Processing)."
      id: A_dMCVJ7tUE
    - title: I Need
      text: Video made with Animaker and Processing.
      id: fUEZRcjXwNU
    - title: Clouds (עננים)
      text: Video made with Processing.
      id: 0BVqFYParRs
    - title: Morning Song of Senlin
      text: Conrad Aiken.
      id: ZTPJz3taQXc

# ── Pinned posts (by address) ──
posts:
  label: Writing
  heading: Pinned posts
  pinned:
    - /flutter/2023/10/27/Animation-video-in-flutter.html
    - /flutter/2023/10/13/mocking-bluetooth-in-flutter-updated.html
    - /unity/space short/2023/11/19/space-short-is-out.html
  link: All posts →
---
