---
title:  "Write, view and share files in Flutter"
categories: flutter
tags: [file,share]
date: 2022-11-10
permalink: "/flutter/2022/11/10/write-view-and-share-files-in-flutter.html"
---



<img src="/assets/images/app-files-flutter/full_file_app.gif" alt="gif of app creating, saving, selecting and sharing files" title="create, select and share files in flutter" class="align-right" loading="lazy" />

Many apps need to save files that the user can afterwards view such as log files, data files, etc. I used to create the files and save them in Downloads or Documents.  However, as Android becomes more security and privacy conscious, Android is using storage scoping, and saving csv files to Downloads has become difficult. 
Each app has its own folder for app files, where it can save whatever it wants without additional permissions needed. However, this is typically not accessible to the user. The solution is to have _from within the app_ a page that allows the user to view the app files, select them, and share them. But how to do this in Flutter?
<!--more-->

For this I wrote a set of two articles in Medium:
- [Part I](https://medium.com/@dsavir-h/write-view-and-share-app-files-part-i-d6f2170f2cb2)
- [Part II](https://medium.com/@dsavir-h/write-view-and-share-app-files-part-ii-20a7a7435df2)

The resulting example app looks the the gif above. You can also checkout  the code on [GitLab](https://gitlab.com/dsavir/medium-file-app).

