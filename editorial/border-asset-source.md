# Approved Border Asset Source

## Source image

- File: `public/边框.jpeg`
- Dimensions: 890 × 890 px
- Aspect ratio: 1:1
- Format: JPEG, RGB, three-channel
- Alpha: none
- Visual structure: one complete square botanical frame with gold leaves, vines, and corner flourishes around a large empty centre.
- The image contains a white/grey checkerboard printed into the JPEG background. This is not a transparent alpha channel.
- Original file was not modified or overwritten.

## Website derivative

- File: `public/边框-transparent.png`
- Dimensions: 890 × 890 px
- Purpose: remove the baked checkerboard so the approved frame can sit over the dark navy page.
- Method: chroma-key alpha extraction. The original leaf pixels and colours are preserved; only transparency is added to neutral checkerboard pixels.
- This is an adaptation of the supplied image only. No replacement artwork, new vines, new leaves, or other decorative assets were added.

## Integration

The approved frame is applied to the shared Narrative-through-Character-Relationships wrapper with CSS `border-image`:

- Complete source frame preserved as the sole decorative source.
- Nine-slice border-image keeps corner artwork at its original proportions.
- Edge slices repeat rather than stretch the leaves or vines.
- The frame height follows the combined page content.

## Preservation check

- Original `public/边框.jpeg` MD5 remains `e3c2589b059e8e13dbc3705e64f9a972`.
- The original image was not overwritten.
- The transparent derivative is 890 × 890 RGBA PNG.
- Border-image corners are not stretched; edge sections repeat to follow the content height.
