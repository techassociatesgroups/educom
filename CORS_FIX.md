# How to fix CORS issues in Firebase Storage

The error you are seeing (`Access to XMLHttpRequest ... has been blocked by CORS policy`) happens because Firebase Storage blocks uploads from `localhost` by default.

To fix this, you need to configure CORS for your storage bucket.

## Step 1: Install gsutil (Google Cloud SDK)
If you don't have `gsutil` installed, you can try using the Google Cloud Console, but the command line is faster.

However, since installing the full SDK might be overkill, here is a **JavaScript-only workaround** that often works for development, or instructions on how to set it via the Google Cloud Console.

### Method A: Google Cloud Console (Easiest UI way)
1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Select your project `educom-6b07b`.
3.  Click on the **Activate Cloud Shell** button (terminal icon in the top right).
4.  In the Cloud Shell terminal at the bottom of the screen, create a CORS file:
    ```bash
    echo '[{"origin": ["*"],"method": ["GET", "HEAD", "PUT", "POST", "DELETE", "OPTIONS"],"maxAgeSeconds": 3600}]' > cors.json
    ```
5.  Run the command to update your bucket:
    ```bash
    gsutil cors set cors.json gs://educom-6b07b.firebasestorage.app
    ```
    *(Note: Double check your bucket name in Firebase Console -> Storage. It is usually `your-project-id.appspot.com` or `your-project-id.firebasestorage.app`)*.

### Method B: Local `gsutil` (If you have it)
Run the same command as above in your local terminal if you have Google Cloud SDK installed.

## Alternative: Check your `firebase.js` config
Sometimes, using the wrong `storageBucket` URL causes issues.
Your current config in `src/firebase.js` is:
`storageBucket: "educom-6b07b.firebasestorage.app"`

Please verify in the **Firebase Console -> Storage** that this is indeed the correct bucket URL. Sometimes it is `educom-6b07b.appspot.com`.

## Immediate Fix attempt
I have created a `cors.json` file in your project root. If you have `gsutil` installed, run:
`gsutil cors set cors.json gs://educom-6b07b.firebasestorage.app`
