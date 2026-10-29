# Publish your website with GitHub and Vercel

The `GitHub_Vercel_Upload.zip` file contains the complete website source and its public data/assets, ready for GitHub and Vercel. The existing website remains available while you set this up.

## 1. Extract the ZIP

Right-click `GitHub_Vercel_Upload.zip` in Windows and choose **Extract All**. Open the extracted folder. You should see `package.json`, `vercel.json`, `src`, and `public` together.

Upload the extracted contents to GitHub; uploading the ZIP itself will not publish a working website.

## 2. Create your GitHub repository

1. Sign in to https://github.com and open https://github.com/new.
2. Under your personal account, name the repository `syed-europe-pet-food-intelligence`.
3. Select **Private** if you want to keep the source code private. A private repository can still have a public website on Vercel.
4. Leave the options to add a README, .gitignore, or license unchecked; the package already includes a README and .gitignore.
5. Click **Create repository**.

## 3. Upload the website in two batches

GitHub's web uploader accepts up to 100 files at a time. This package is split into two upload instructions so all assets are included.

1. On the empty repository page, click **uploading an existing file**.
2. Drag everything from the extracted folder **except the `public` folder** into the upload area. This includes the `src` and `tests` folders, the configuration files, and README. Windows may hide `.gitignore`; include it if visible.
3. Click **Commit changes** and commit directly to `main`.
4. At the repository root, choose **Add file > Upload files**.
5. Drag the entire **`public` folder** into the upload area, then **Commit changes** to `main` again. Keep the folder name: the repository must have `public/data/app.json`, not a top-level `data/app.json`.
6. Check that `package.json`, `vercel.json`, `src`, and `public` are visible at the repository root. Do not put them inside another `platform` or ZIP-name folder.

If the browser uploader cannot preserve folders, use GitHub Desktop to add the same extracted contents instead.

## 4. Import the repository into Vercel

1. Open https://vercel.com/new and sign in with GitHub.
2. Allow Vercel to access the repository you just created. You can grant access to only that repository.
3. Click **Import** beside `syed-europe-pet-food-intelligence`.
4. Use project name `syed-europe-pet-food-intelligence`, if available. Vercel will confirm the final available address.
5. Confirm these build settings:

| Setting | Value |
| --- | --- |
| Framework Preset | Vite |
| Root Directory | Repository root (leave unchanged) |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment variables | None required |

The included `vercel.json` also declares the framework and commands.

6. Click **Deploy**. Wait for the deployment to report **Ready**.

Vercel Hobby is free for personal, noncommercial use within its usage limits. If this platform is used for business/commercial purposes, Vercel requires a paid plan. Do not select a paid plan or trial unless you intend to use it.

## 5. Keep visitors from needing a login

Open your Vercel project's **Settings > Deployment Protection**. If **Vercel Authentication** is enabled, use **Standard Protection**, which keeps the production domain public, or turn Vercel Authentication off. Do not choose protection for all deployments if you want unrestricted public access.

Share the stable production address from **Domains**, such as `https://syed-europe-pet-food-intelligence.vercel.app` if available. The example is not a reserved or already deployed URL. Generated preview/deployment addresses may have different protection settings.

Open the production address in an incognito/private browser window to confirm that visitors see the dashboard directly. The footer already contains **Developed by syed4152@gmail.com**.

## Updating the website later

Commit updated source/data files to the connected `main` branch. Vercel will build and deploy the update automatically. Do not upload `node_modules`, build caches, or local credential files.

Saved review notes are stored in each browser's local storage. Moving to a new hostname does not transfer notes previously saved under the old hostname.

## Official references

- GitHub upload instructions and limits: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- Vercel Vite support: https://vercel.com/docs/frameworks/frontend/vite
- Vercel GitHub integration: https://vercel.com/docs/git/vercel-for-github
- Vercel deployment protection: https://vercel.com/academy/optimize-your-vercel-account/deployment-protection
- Vercel Hobby plan: https://vercel.com/docs/plans/hobby
