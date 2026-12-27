# Generated images: write the prompt, place the result

Some carousels want an image that no photo library has: a cinematic scene, an abstract field of light, a mood for a big idea. You can't generate images here, but you can write the prompt that gets a good one, hand it over, and build the slides around the image when it comes back. Read this when the look is Big Picture, when the person asks for a generated or "AI" image, or when a slide needs a picture and no photo of theirs or openly licensed one fits.

Generated images are opt-in. Real photos (theirs first, then openly licensed, see `materials.md`) come first. Offer generation in one line when it would help; don't push it.

## Never generate

- **Real people**, named or recognisable, or a "photo" of someone in a scene they weren't in.
- **Events presented as real**: a protest, a disaster, a product launch, a meeting that didn't happen as shown.
- **Real logos, products, brands or screenshots.** Put the person's real logo on the slide as type or as their file; never inside a generated image.
- **Text in the image.** The words are set in HTML, where they are sharp, spelled right and editable. Generators still garble letters.

If the person asks for one of these, say why in one line and offer the nearest honest version: an illustrative scene with no identifiable people, or their own photo.

## Writing the prompt

One prompt per distinct image, not per slide: most carousels need one to three images, re-cropped across slides. Write each prompt as plain sentences in this order:

1. **Subject and setting.** What is in the frame and where. Concrete nouns: "a field of orange poppies at night", not "growth and innovation".
2. **Light.** Where it comes from and its colour: "a single ribbon of warm light arcing from the lower left, the rest in near darkness".
3. **Camera.** Lens and distance: "low angle, 35mm, shallow depth of field, the nearest flowers soft".
4. **Palette.** The look's ground and the brand accent: "near-black, with the light in amber close to #E9A55C".
5. **Composition, with the empty zone named.** Say exactly where the type will go and that it stays empty and dark: "the top 40% of the frame is empty dark sky with no detail". This is the most important sentence.
6. **Format.** "Portrait, 4:5, at least 1080 x 1350 pixels" (stories: 9:16, 1080 x 1920).
7. **Exclusions.** "No text, letters, numbers, logos, watermarks or people."

For a series, write one **style sentence** (light, palette, lens, grain) and repeat it word for word in every prompt, so the images read as one set.

Example, for a slide whose headline sits in the top 40%:

> A wide field of orange poppies at night, seen from ground level. A single ribbon of warm light arcs from the lower left toward the upper right, scattering into fine glowing threads. Low angle, 35mm, shallow depth of field, the nearest flowers soft and out of focus. Near-black ground, the light in amber close to #E9A55C, faint film grain. The top 40% of the frame is empty dark sky with no detail. Portrait, 4:5, at least 1080 x 1350 pixels. No text, letters, numbers, logos, watermarks or people.

## Handing it over

Write the prompts to `prompts.md` in the deck folder: one numbered section per image, with the prompt, the slides it serves, and the file name you expect back (`images/bg-1.png`). Then tell the person, briefly:

- paste each prompt into any image generator they have (Gemini's image model, Higgsfield, Midjourney, ChatGPT, anything), generate a few, and pick the one where the empty zone is really empty
- send the images back (or save them into `images/` with those names)
- you'll fit them to the slides

Meanwhile, build `slides.html` with those paths and render a draft. The build reports a missing file for each image not yet there; that's expected. The draft lets you check the type, the dark zones and the copy on the plain ground. Never hand over a deck with a missing image.

**If your agent already has an image-generation tool** (a connected image service, an MCP server), use it with the same prompts and save the results into `images/` yourself. The rules above still apply. Don't ask people to sign up for a service, and never use credentials they didn't give you for this.

## When the images arrive

1. Save them into `images/` and look at each one before using it.
2. Reject and re-prompt if it has: letters or fake text anywhere, a face that could be taken for a real person, a mangled hand or object near the focus, detail in the zone meant for type. Say what was wrong and adjust the prompt (one change at a time: usually the composition sentence).
3. Check the size. Under 1080 px on the side that fills the slide will look soft; say so and ask for a larger export or an upscale.
4. Fit it: `object-fit: cover` with `object-position` to put the empty zone under the type. Fade an edge into the ground with a gradient where the image meets it; add a scrim only where text sits.
5. Render, look at every slide, and check the type's contrast by eye (the checker can't measure over an image).

## Credits and labels

- In `credits.md`, record each generated image: the tool and model if known, the date, the prompt, and any edits.
- Alt text describes what the image shows; it doesn't need to say "AI".
- If a generated image could pass for a real photograph, tell the person to turn on the platform's AI label when they post, and mention it in the hand-over.
