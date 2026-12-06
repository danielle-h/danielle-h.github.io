---
# The home page. Edit the text below freely; the layout lives in src/pages/index.astro.
# Sections are listed in the order they appear on the page.
# Text with a colon (:) or starting with a quote must stay inside "double quotes".

description: Projects, tools, videos, and posts by Danielle Honigstein

# ── Top of the page. heading, text: over the growing vines. label, hire: in the strip just below. vinesCaption: opens the p5.js sketches section ──
hero:
  label: Programmer · Physicist · Musician · Digital artist
  heading: Welcome!
  text: "This is where I keep the things I make with code for fun: games, free tools, sketches, music and posts."
  hire: "Looking to hire me? My freelance work is at Honey & Stone: apps, research software, and devices that talk to phones."
  vinesCaption: "A p5.js sketch of growing vines. Hypnotizing, isn't it?"

# ── Apps & games ──
apps:
  label: Apps & games
  heading: Things you can play with
  items:
    - title: Auto Traveler's Prayer
      text: A traveler's prayer (tefilat haderech) app that plays a timed audio recording when a trip starts. Android only.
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

# ── Music & videos ──
music:
  label: Music & videos
  heading: I also sing and play the piano
  text: "My new music is on my music channel on YouTube. Older songs and coding videos are on my main YouTube page, many of them with visuals made in Processing."
  musicChannel: https://www.youtube.com/@DanielleHonigsteinMusic
  mainChannel: https://www.youtube.com/@daniellehonigstein3903
  videos:
    - title: Nothing else matters piano cover and video
      text: "This unites some of my favorite subjects: Singing, piano, Metallica, and programming (Processing)."
      id: A_dMCVJ7tUE
    - title: Slide in animations in Flutter
      text: How to enhance your column of widgets with that little extra that adds a lot of cool.
      id: bcdVxweFhzI
    - title: Flower and Candle Animation (Flutter)
      text: A follow-along animation for the flower and candle breathing exercise for children to relieve anxiety.
      id: mSKDRyqCIrI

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
