# ⚠️ CRITICAL: Manual Action Required to Fix File Upload

The "File not uploading" error is caused by **CORS (Cross-Origin Resource Sharing)** restrictions on your Firebase Storage bucket. This is a security feature of Google Cloud that blocks uploads from `localhost` by default.

**Since `gsutil` is not installed on your system, you MUST do this manually in the Google Cloud Console.**

## Step-by-Step Fix

1.  **Open Google Cloud Console**:
    Click this link: [https://console.cloud.google.com/](https://console.cloud.google.com/)

2.  **Select Your Project**:
    Ensure `educom-6b07b` is selected in the top bar.

3.  **Open Cloud Shell**:
    Click the **Terminal Icon** (>_) in the top right corner of the page.

4.  **Run These 2 Commands**:
    Copy and paste these commands into the Cloud Shell terminal at the bottom of the browser window:

    **Command 1 (Create config file):**
    ```bash
    echo '[{"origin": ["*"],"method": ["GET", "HEAD", "PUT", "POST", "DELETE", "OPTIONS"],"maxAgeSeconds": 3600}]' > cors.json
    ```

    **Command 2 (Apply config):**
    ```bash
    gsutil cors set cors.json gs://educom-6b07b.appspot.com
    ```
    *(If that fails, try: `gsutil cors set cors.json gs://educom-6b07b.firebasestorage.app`)*

5.  **Restart Your App**:
    Go back to your local terminal, stop the server (Ctrl+C), and run `npm run dev` again.

## Why is this happening?
Browsers block web pages from sending data to a different server (like Firebase Storage) unless that server explicitly says "It's okay, I accept data from this website." By default, Firebase Storage doesn't say this for `localhost`. The commands above tell it to accept uploads from anywhere (or you can restrict it to your domain later).
