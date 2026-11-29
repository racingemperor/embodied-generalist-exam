# Stellar leaderboard studies

The production leaderboard at `leaderboard.html` adopts the Andromeda galaxy. Four independent visual studies remain available through this preview, without a separate navigation entry.

Run `python -m http.server 4177 --bind 127.0.0.1` from this directory, then open `http://127.0.0.1:4177/leaderboard-prototype.html`.

| Variant parameter | Visual rule |
| --- | --- |
| `solar` | The leader occupies the center; other models orbit outward. |
| `andromeda` (default) | The colorful, tilted galaxy. The leader occupies its core; stronger models lie closer to the core. |
| `voyage` | A common origin with longer comet trails for stronger models. |
| `vault` | Higher positions form a constellation above a planetary horizon. |

The selected Andromeda direction restores the original colorful galaxy from `5dfe3df`: dark star field, blue-violet spiral arms, pink emission clouds and a warm core. The leading model sits at the actual galactic core. The other seven models occupy the surrounding spiral arms, ordered by increasing on-screen distance from the core. Desktop and mobile use separate layouts, and model positions remain fixed during animation. The surrounding website still follows its light/dark theme. The compact Overall heading and selected-model details remain; scene controls, explanatory captions and the variant switcher stay hidden. Select a model logo to update its identity and, where available, open its existing measured results. Other studies retain their comparison controls at their variant URLs.

Independent study positions illustrate the proposed ordering. The production galaxy uses current measured scores and the same ranks as the task table: highest score at the core, decreasing scores outward; tied scores share a rank. Scope filters update both the galaxy and task table. Selecting a production model opens its existing results and recordings. Model details use the existing published results. All drawing uses local Canvas and the existing official model logos, with no image API or external graphics dependency. Reduced-motion preferences disable automatic animation.

Cloud textures, the dense star field, dust lanes and distant galaxies are cached; expensive generation runs only when the viewport or variant changes. The structural reference is [NASA's Messier 31 imagery](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/). This is an artistic procedural rendering with no NASA images embedded.

The renderer is shared by the production page and independent previews. Each mount owns and disposes its animation and event listeners. Gold, silver and bronze light halos distinguish ranks one, two and three in Andromeda; these follow actual ranks when the scope changes, including ties. Logo containers are transparent, without added white discs; original brand shapes are retained. The xAI mark has a transparent-background derivative for star scenes.

## Solar perspective

An additional independent study is available at `solar-perspective.html`. The viewpoint sits beside a large cropped Sun on the left, looking outward toward seven model planets. White elliptical orbit lines, small asteroids, lit planetary surfaces and a distant star field establish scale and depth. The leading model's logo sits on the Sun. The existing Andromeda study is unchanged.

The solar view reuses the official model roster, result links and site theme. Logo buttons select a model in place. The background is drawn and cached locally, with only sparse star glints animated; reduced-motion preferences keep it static. Mobile uses a separate vertical arrangement. Source files are `solar-perspective.html`, `solar-perspective.css` and `solar-perspective.js`.
