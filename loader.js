/* =============================================================================
   Loader: black screen, the logo mark and a thin bar, then a fade.
   The markup is in each page and the look is in style.css, so it is on screen
   before this script runs. All this does is take it away.
   ========================================================================== */

(() => {
    const loader = document.getElementById('loader');
    if (!loader) return;

    const done = () => {
        loader.remove();
        document.body.classList.remove('loading');
    };

    /* Shown once per session: every page after the first opens straight away. */
    let seen = false;
    try { seen = sessionStorage.getItem('hl-seen') === '1'; } catch (e) { /* private mode */ }
    if (seen) return done();

    /* Deliberately not waiting on window.load, which waits for every image. */
    const HOLD_MS = 800;
    const FADE_MS = 450;

    setTimeout(() => {
        loader.classList.add('done');
        document.body.classList.remove('loading');
        try { sessionStorage.setItem('hl-seen', '1'); } catch (e) { /* private mode */ }
        setTimeout(done, FADE_MS);
    }, Math.max(0, HOLD_MS - performance.now()));
})();
