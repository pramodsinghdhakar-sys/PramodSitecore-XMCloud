# Bright Horizons Storybook Setup Guide

## 1. Prerequisites
Before starting, ensure you have the following installed on your system:
- **Node.js**: Version 18 or higher (LTS recommended).
- **NPM**: Included with Node.js.

## 2. Installation Steps

### Step 1: Extract the Project
1.  Unzip the provided project file to a location on your computer (e.g., `C:\Projects\BrightHorizons`).

### Step 2: Open Terminal
1.  Open your command prompt (cmd) or PowerShell.
2.  Navigate to the project folder where `package.json` is located.
    ```bash
    cd path\to\extracted\folder\Pramod-xm-cloud-app
    ```

### Step 3: Install Dependencies
Run the following command to install all necessary libraries:
```bash
npm install
```
*Note: This may take a few minutes.*

## 3. Running Storybook

To view the component library:
```bash
npm run storybook
```
-   This command starts a local server.
-   It will automatically open your default browser to `http://localhost:6006`.
-   You can view all components like `Accordion`, `ContactFormBanner`, `ImageGallery`, etc.

## 4. Building Storybook (Optional)

To create a static build of the Storybook (e.g., for deployment):
```bash
npm run story:build
```
-   The output files will be generated in the `storybook-static` folder.

## 5. Important Paths & Configurations

-   **Global Styles**: `src/assets/styles/globals.css` (Contains the `#F5E600` background color setting).
-   **Component Mocks**: `src/mocks/components/` (Contains data for components).
-   **Storybook Config**: `.storybook/main.ts` (Contains alias mappings).

## 6. Troubleshooting

-   **"Failed to resolve import"**: Ensure you are in the correct directory and `npm install` completed without errors.
-   **Port already in use**: If port 6006 is busy, Storybook will try to find the next available port. Check the terminal output for the correct URL.
