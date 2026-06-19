# Quickstart: Run and Validate TodoApp Frontend

Prerequisite: a modern browser and a local web server for ES module support.

Run locally:

1. Start a simple server from the app root:

```bash
python -m http.server 8080
# or
npx serve .
```

2. Open `http://localhost:8080` in your browser.
3. Create a new list using the "New list" control.
4. Select the list, add items with title and optional description, and toggle completion.
5. Refresh the page and confirm that the list, items, and completed state persist.

Validation:

- Verify the list still appears after refresh.
- Verify completed items remain checked and visually styled.
- Confirm client-side validation prevents empty titles.
- Use Tab/Enter to navigate the app and ensure keyboard focus is visible.
