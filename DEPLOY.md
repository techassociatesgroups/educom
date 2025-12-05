# Deployment Instructions

Your application is built and ready for deployment!

## Option 1: Firebase Hosting (Recommended)

Since you are already using Firebase for Auth and Database, this is the easiest option.

1.  **Login to Firebase**:
    Open your terminal and run:
    ```bash
    npx firebase-tools login
    ```
    Follow the browser prompt to authenticate.

2.  **Initialize Project** (Already configured via `firebase.json`, but good to link):
    ```bash
    npx firebase-tools use --add
    ```
    Select your project (`educom-6b07b`) from the list.

3.  **Deploy**:
    ```bash
    npx firebase-tools deploy
    ```

    This will deploy your `dist` folder (created by `npm run build`) to a public URL (e.g., `https://educom-6b07b.web.app`).

## Option 2: Vercel

1.  Install Vercel CLI: `npm i -g vercel`
2.  Run `vercel`
3.  Follow the prompts (Set output directory to `dist`).

## Option 3: Netlify / Others

Drag and drop the `dist` folder to the Netlify dashboard.
