# Change Log — 7 December 2026: User-supplied hero video — single-player correction

- Removed the extra/duplicate blurred video layer from the Home hero.
- Removed the hero copy, shade, framing panel and decorative overlay elements so the supplied footage is the only content in the hero immediately below the navigation.
- The single HTML5 video player loads the local MP4 at `public/media/qureshi-kabab-film.mp4`.
- The complete portrait 9:16 source frame is shown with `object-fit: contain`; the side areas are a solid dark colour, not another video or image.
- Preserved muted autoplay, looping, inline playback and visibility-aware playback.

## Validation

- Source/project checks are run with `npm run check`.
- The bundled MP4 checksum matches the user-uploaded source file.
- Supplied video metadata: H.264/AAC, 720×1280, approximately 20.1 seconds.
- A production build requires dependencies to be installed; it is not claimed as verified by this correction.
