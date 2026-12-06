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
