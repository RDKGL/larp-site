# Larp Linux SDDM theme gallery

Upload the [`public/`](public/) folder to Cloudflare Pages, or use `public` as the build output directory when connecting a Git repository containing this site. Leave the build command empty. The Russian gallery is at `/sddm-screens/` and the English gallery is at `/sddm-screens/en/`.

The WebP thumbnails are frames from [Qylock’s published previews](https://github.com/Darkkal44/qylock#gallery). Each thumbnail opens the original animation. The gallery links to the theme source and the upstream artwork and font credits.

Once the public URL is live, set `SDDM_GALLERY_URL` in the installer’s `sddm.py` and regenerate `SDDM_GALLERY_QR` from the exact URL. Keep the matrix at 33 modules per side or smaller so it fits the standard 80×24 installer screen. Sync the installer package source and rebuild the package after changing the URL.
