# Aditya Pratap Vishwakarma | Portfolio

A static portfolio for a Java web developer in Lucknow. Browse the project directory by category, search for a technology or feature, and open a live project, source repository or saved screenshot. The search and category are stored in the page URL so filtered views can be shared. [Open the Vercel site](https://adityagit-portfolio.vercel.app/) · [Open GitHub Pages](https://adityagit8009.github.io/Portfolio/) · [Download the CV](MyResume.pdf)

## Selected projects

| Project | What you can try |
| --- | --- |
| [EnterpriseOS](https://adityagit-enterpriseos-planning.vercel.app/) | Zoom a project timeline and inspect a fictional task. |
| [FurnitureSuite](https://adityagit-furniture-room-planner.vercel.app/) | Arrange, rotate and save sample furniture in a room. |
| [Launchpad](https://adityagit-launchpad-opportunities.vercel.app/) | Search fictional opportunities by role or company. |
| [BNMC College](https://adityagit-bnmc-college.vercel.app/) | Browse campus information, courses, admissions and galleries. |
| [Taj Hotel](https://adityagit-taj-hotel-demo.vercel.app/) | Explore destinations, hotels, experiences and offers in the website demo. |
| [Music library](https://adityagit-spotify-library.vercel.app/Spotify/index.html) | Search artwork and use the keyboard-accessible player. |
| [Calculator](https://adityagit-calculator.vercel.app/Calculator/index.html) | Evaluate typed arithmetic with Enter or use the keypad. |

The [IIMM Ayodhya](Screen2.png) and [Vinegar and Jaggery Products](Screen4.png) cards link to saved screenshots.

## Preview and build

From the repository root, serve the page with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local portfolio](http://127.0.0.1:8000/). For Vercel, `node build-static.mjs` copies the public files into `dist/` using the allowlist in the build script.

| File | Contents |
| --- | --- |
| [index.html](index.html) | Project descriptions and links, biography, skills and contact information |
| [assets/css/portfolio.css](assets/css/portfolio.css) | Responsive layout, colors and keyboard focus styles |
| [assets/js/portfolio.js](assets/js/portfolio.js) | Project search, URL state and the WhatsApp draft form |
| [assets/projects/](assets/projects/) | Screenshots of the public demos |

The project cards and direct contact links remain available with JavaScript disabled. The contact form opens a WhatsApp draft for the visitor to review and send.
