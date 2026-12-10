> **Historical snapshot (4 December 2026) — superseded on 6 December 2026.** This earlier 16-item curation is not the current Menu page. The current site uses the complete 101-item owner-supplied menu, 20 sections, 139 price/portion choices, and 101 distinct Google Images results. See [the current 101-item photo source map](./MENU-PHOTO-SOURCES-2026-12-06.md) and [the 6 December changelog](./CHANGELOG-2026-12-06-KIAAN-SIGNIN-FOOTER-101-MENU.md).

# Qureshi Kabab menu and photo research — 4 December 2026

## Source priority

The menu was curated from three Qureshi-specific public sources:

1. Qureshi's official Facebook page: https://www.facebook.com/qureshikababbd/
2. A public feed mirror of Qureshi's Facebook posts, which exposes post dates, captions and attached image URLs: https://www.restaurants10.com/BD/Dhaka/941786519330586/Qureshi-Kabab-%27n-Restaurant
3. Qureshi's own public Engaze storefront/catalogue: https://qureshikababbd.engaze.ai/ (the storefront currently says **Order taking is off**; only its read-only catalogue data was inspected)
4. Qureshi's public restaurant photo gallery: https://www.moumachi.com.bd/biz/qureshi-kabab-restaurant-nurjahan-road
5. ReserveIt's Qureshi menu listing (123 entries), used only to check dish names and selected price snapshots: https://reserveit.com.bd/restaurant/VTJGc2RHVmtYMStxbG0yNTdtc25weFl2VTVp

## Final curated 16-item menu and unique image mapping

Each item has a distinct image URL; no URL is repeated across the 16 cards.

| Website item | Photo source | Photo URL / file mapping | Price state |
|---|---|---|---|
| Chicken Afghani Kabab | Qureshi Facebook post (22 Aug 2026) | `img5.restaurants10.com/801/210/1080030778012104.jpg` | ৳325, ReserveIt snapshot |
| Beef Boti Kabab | Qureshi Facebook post (20 Aug 2026) | `img5.restaurants10.com/152/494/1078235711524944.jpg` | ৳250, ReserveIt snapshot |
| Beef Kashmeeri Seekh Kabab | Qureshi Facebook post (16 Sep 2026) | `img4.restaurants10.com/582/171/1101934705821711.jpg` | ৳285, ReserveIt snapshot |
| Tandoori Murgh | Qureshi Engaze catalogue | `Tandoori_Murgh_single_906034.jpeg` | ৳170, ReserveIt snapshot |
| Hyderabadi Mutton Biryani | Qureshi Facebook post (31 Aug 2026) | `img5.restaurants10.com/056/177/1087867440561771.jpg` | Ask for price |
| Qureshi Shahi Mutton Kacchi | Qureshi Facebook post (28 Aug 2026) | `img4.restaurants10.com/748/738/1085277927487389.jpg` | Ask for price |
| Chicken Bhuna Khichuri | Qureshi Facebook offer post (11 Sep 2026) | `img3.restaurants10.com/625/195/1097632306251951.jpg` | Ask for price |
| Chicken Biryani | Qureshi public photo gallery | `20239-5158_qureshi-kabab-n-restaurant-chicken-biryani.png` | Ask for price |
| Qureshi Shahi Haleem Beef | Qureshi Engaze catalogue | `Qureshi_Shahi_Haleem_Beef_958896.jpeg` | Ask for price |
| Chui Jhal | Qureshi public photo gallery | `20239-5157_qureshi-kabab-n-restaurant-chui-jhal.png` | Ask for price |
| Karai Chicken | Qureshi public photo gallery | `20239-5159_qureshi-kabab-n-restaurant-kara-chicken.png` | ৳405, ReserveIt snapshot |
| Alu Chop (1 pc) | Qureshi Engaze catalogue | `Alu_Chop_1_pc_525681.png` | Ask for price |
| Qureshi Breakfast Selection | Qureshi Facebook breakfast post (24 Aug 2026) | `img5.restaurants10.com/788/317/1081320107883171.jpg` | Ask for price |
| Laccha Paratha | Qureshi Engaze catalogue | `Laccha_Paratha_203526.jpeg` | Ask for price |
| Zeera Pani | Qureshi Engaze catalogue | `Zeera_Pani_386250.jpeg` | Ask for price |
| Zilapi | Qureshi Engaze category catalogue | `Zilapi_778297.jpeg` | Ask for price |

The image URLs above are shortened for readability; the complete URLs are present in `src/siteShared.jsx` under `QURESHI_MENU_PHOTOS`.

## Why the final menu has 16 items

The ReserveIt listing exposes many more than 16 products, but the brief also required a different, matching Qureshi food photo for every displayed item. The public Facebook post mentioning Chicken Afghani and Chicken Morshi uses one shared attached photograph; Chicken Morshi is therefore not duplicated as a second card using the same image. Direct Facebook crawler image URLs for some older posts (including Beef Plain Seekh and Coral BBQ) failed the browser image-load check, so they were not used as menu card sources. The site intentionally favours 16 photo-backed selections over a 56/123-item list with repeated, unrelated or broken imagery.

## Prices and caveats

Only five displayed prices were cross-checked against the public ReserveIt menu snapshot: Tandoori Murgh ৳170, Chicken Afghani Kabab ৳325, Beef Boti Kabab ৳250, Beef Kashmeeri Seekh Kabab ৳285 and Karai Chicken ৳405. These are public listing snapshots, not guaranteed current prices. All other items display **Ask for price**. Qureshi's Engaze public storefront currently reports **Order taking is off**; its catalogue endpoint did not expose item-level current prices or an active branch for checkout. No order was submitted and no store data was changed.

## Image verification

On 4 December 2026, 16 unique image URLs from the public Facebook-post mirror, Qureshi photo gallery and Qureshi Engaze catalogue were loaded in a modern browser session; all 16 returned image dimensions successfully at that time. The app uses the matching source image on each menu card and a named dish fallback if a remote host later blocks or removes the image. The source photos remain remote URLs, not downloaded copies.

## Social destinations

- Facebook: https://www.facebook.com/qureshikababbd/
- Instagram: https://www.instagram.com/qureshikababbd/
- WhatsApp: https://wa.me/8801733488707
- Google Maps directions: https://www.google.com/maps/dir/?api=1&destination=23.7604304,90.3617737
- Google reviews/search: https://www.google.com/search?q=Qureshi+Kabab+n+Restaurant+Mohammadpur+reviews

No TikTok, YouTube or other unverified profile has been added.
