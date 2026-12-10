# Hero film engineering

`HeroStory` renders exactly one local HTML5 video at `/media/qureshi-kabab-film.mp4` directly below the navigation. The supplied source is portrait 9:16 (720×1280), so the complete frame is preserved with `object-fit: contain` and centred in a full-width dark hero area. There is no second/blurred video, no old video background, and no text or image overlay on the footage. The player is muted, autoplaying, looping and inline; an `IntersectionObserver` and the Page Visibility API pause it while offscreen or while the browser tab is hidden.

The platter builder is a photo-led menu configurator. Its selected dish preview resolves directly to the same catalogue image used by the corresponding menu card. It intentionally has no generated plate/skewer model or WebGL overlay; bread, spice and chutney remain structured option labels.
