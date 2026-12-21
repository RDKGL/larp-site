# Larp Linux SDDM theme gallery

The GitHub Pages workflow publishes the [`public/`](public/) folder on every push to `main`. In the repository settings, open **Pages** and select **GitHub Actions** as the source. The Russian gallery is at [`/larp-site/sddm-screens/`](https://rdkgl.github.io/larp-site/sddm-screens/) and the English gallery is at [`/larp-site/sddm-screens/en/`](https://rdkgl.github.io/larp-site/sddm-screens/en/).

The WebP thumbnails are frames from [Qylock’s published previews](https://github.com/Darkkal44/qylock#gallery). Each thumbnail opens the original animation. The gallery links to the theme source and the upstream artwork and font credits.

If the public URL changes, update `SDDM_GALLERY_URL` in the installer’s `sddm.py` and regenerate `SDDM_GALLERY_QR` from the exact URL. Keep the matrix at 33 modules per side or smaller so it fits the standard 80×24 installer screen. Sync the installer package source and rebuild the package after changing the URL.
