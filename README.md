# The Golden Chapter

A luxury, interactive digital farewell gift celebrating a manager's journey into motherhood. Designed mobile-first for iPhone and hosted with zero paid APIs or backend dependencies.

## Customising the Gift

Open [`js/config.js`](js/config.js) to update:

- **Passcode (`auth.password`)**: Currently set to `MAMA` (case-insensitive by default). Change it to any word, nickname, or date, and update `auth.hint` accordingly.
- **Personal Farewell Message (`farewellMessage`)**: Edit the paragraphs displayed inside the Screen 8 ivory storybook.
- **Quiz Questions, Poems, or Closing Note**: All copy lives cleanly in `js/config.js`.

## Hosting Free on GitHub Pages

1. Push the contents of this folder (`index.html`, `css/`, `js/`) to a GitHub repository.
2. In your repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Share the generated `https://<username>.github.io/<repo>/` URL.
