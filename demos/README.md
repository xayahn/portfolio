# Portfolio demos

FindIt and EduForge use the original React Native screens with a small, in-memory dataset for visitors. Reports, enrollments, and submissions reset on reload. The demos do not require an account or write to a production service.

The Next.js site serves the browser exports from `public/apps/findit` and `public/apps/eduforge`. The two folders here contain the editable Expo sources. The links on the portfolio homepage open each app's `index.html`.

To rebuild a demo, install the dependencies in its folder and run `npm run build`. The resulting `dist` is a standalone Expo web export. Deploy its contents at `/apps/findit/` or `/apps/eduforge/`, as set in the corresponding `app.json`. Keep its script and media directories together.
