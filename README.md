# wiki-wildwizardcreation
### for all projects housed within the [wiki.wildwizardcreation.com](http://wiki.wildwizardcreation.com) subdomain

#### !! all projects under this domain and repo, unless specified, are classified as private wikis and are currently not open for public editing or adjustment !!

**file structure should more or less follow this crude recreation of the 'traditional' wikimedia structure**
```
project / subdomain repo
│   index.html <- main landing page. recent global updates and links to the actual wikis
│   styles.css <- global wiki styling / the wiki's "skin"
│
└─── <wiki name as it will appear in the url> <- folder for the entirety of the individual wiki
│   │   <shortened/abbreviated wiki name>-styles.css <- local styling for the wiki. does not and should not entirely overwrite the global skin.
│   │   index.html <- landing page for the wiki aka the home page. for recent local wiki updates, blurbs, popular pages, etc
│   │   Character1.html <- wiki page (capitalization matters for redirects)
│   │   Character2.html
│   │   Location1.html
│   │   Event1.html
│   └─── images <- media folders for the individual wiki. global media shouldn't be needed unless required by the skin, in which case they should go to the public/ directory or an equivalent.
│   │   │   Image_Example_1.png <- all of these naming conventions are technically fine. it's up to personal preference if it's consistent across your wiki.
│   │   │   Image-Example-2.gif
│   │   │   ImageExample3.apng
│   └─── videos
│   │   │   video1.mp4
│   │   │   video2.mp4
│   └─── audio
│       │   audio1.mp3
│       │   audio2.mp3
│   
└─── another-wiki-example
    │   index.html
    │   Yay_A_New_Page.html
    │   Another_Epic_Page.html
```

**an explanation of this project specifically**
```
wiki-wildwizardcreation
│   index.html <- landing page
│   styles.css <- global wiki styling
│   README.md <- you are here
│   vercel.json <- static redirects i'll end up reconfiguring at some point
│   middleware.js <- dynamic redirects with help from the manifest
│   package.json <- vercel build rules
└─── src
    │   template-page.html <- page template i'll end up putting somewhere else
```
<details>
<summary>Wiki Content</summary>
coming soon :p
</details>


