# Occasus Theme :city_sunset:
A VS Code theme crafted to bring the warm, vibrant hues of the sunset to your editor, turning every line of code into a golden-hour experience.

Bring golden hour to your editor with *Occasus Theme*, a vivid, warm palette inspired by the colors of a sunset. For a gentler glow, *Occasus Theme Soft* offers a softer take on the same sunset mood. Both variants fully support VS Code's Modern UI.

## Occasus Theme

![Occasus Theme screenshot](assets/python-dark.jpg)

![Occasus Theme gallery](assets/dark-theme-gallery.jpg)

## Occasus Theme Soft

![Occasus Theme Soft screenshot](assets/python-soft.jpg)

![Occasus Theme Soft gallery](assets/soft-theme-gallery.jpg)

## Contributing

This is my first time creating a VS Code theme, so I’d love your ideas and feedback. If you spot something to improve or have a suggestion, feel free to [open an issue](https://github.com/DiegoMont/occasus-theme/issues) or [make a pull request](https://github.com/DiegoMont/occasus-theme).

To edit the theme colors and token IDs:

1. Change the color values for each theme variant or add a new variant in `src/main.ts`.
2. Edit `src/theme-template.ts` to change which palette colors are assigned to VS Code workbench color IDs or syntax token scopes.
3. Run `npm run generate:theme` to regenerate the theme JSON files in `themes/`.

## Helpful links for developing the theme
- [Semantic Highlight Guide](https://code.visualstudio.com/api/language-extensions/semantic-highlight-guide)
- [Theme Color](https://code.visualstudio.com/api/references/theme-color)
