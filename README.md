# Cloakroom

**Photograph your clothes, see them on a realistic model, and turn the look around.**

![Three panels. Different models take turns, a photo of a blue T-shirt, and the same T-shirt on a model.](media/cloakroom.webp)

*Choose a model, photograph a piece, and see it worn. The people are AI-generated.*

> **This is a showcase, not the product.** Cloakroom is a commercial product in development. Its source code is private. Neither Cloakroom nor this repository is open source: see the [licence](LICENSE).

## What it does

- **Models shaped like you.** Women and men with many skin tones and hair types, in four body shapes.
- **Whole outfits.** Combine a dress, top, bottom, outerwear, shoes and an accessory. The model keeps the same pose, so looks are easy to compare.
- **Every angle.** Drag to turn a look all the way round.
- **Your own closet.** One photo of a piece is enough. The background is removed for you.
- **Try before you buy.** Keep pieces you're considering in a wishlist, and wear them with clothes you own.
- **Private by design.** You enter with a personal link and only see your own clothes.

## How a look is made

| Step | Who does it | What happens |
| --- | --- | --- |
| 1. Photo | Person | Take one photo of a piece, or paste a link to a shop page. |
| 2. Cut-out | Model | The piece is cut out of its photo. |
| 3. Outfit | Person | Choose a model and combine pieces. |
| 4. Dressing | Model | An image model puts the outfit on, in the same pose every time. |
| 5. Limits | Code | New looks count towards each person's limit. Saved ones open straight away. |

A new look takes under a minute.

## Read some of the code

Two small parts, to show how it's built. They're for reading only, under the [licence](LICENSE).

- [**Spending limits**](samples/spending-limits): each look costs money to make, so usage is reserved first, in one step. [The test](samples/spending-limits/test_usage.py) sends 40 requests, many at the same moment, against a limit of 5. Exactly 5 get through.
- [**The 360° viewer**](samples/spin-viewer/SpinViewer.tsx): drag, swipe or use the arrow keys to turn a look.

## Not yet

- Trying clothes on a photo of yourself
- Size advice: Cloakroom shows how a look might appear, not whether it fits
- Reliable coats: sleeves or the pose sometimes come out wrong

## Early access

Cloakroom is live by invitation at [cloakroom-ai.vercel.app](https://cloakroom-ai.vercel.app). To try it or talk business, email [heycalvinli@outlook.com](mailto:heycalvinli@outlook.com).

Cloakroom is a product by [Calvin Li](https://www.linkedin.com/in/calvin-li0886/). There's a longer demo on [the project page](https://calvin-li.vercel.app/projects/cloakroom/).

## Licence

Copyright © 2026 Calvin (Yuchen) Li. All rights reserved. You may look at this repository on GitHub. You may not run, copy, change, redistribute or reuse anything in it without written permission. [Read the full licence](LICENSE).
