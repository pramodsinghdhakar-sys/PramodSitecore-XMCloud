# Project Setup Guide

This guide explains how to set up and run the Bright Horizons XM Cloud application on a new machine.

## Prerequisites

- **Node.js**: Ensure Node.js is installed (LTS version recommended, e.g., v18 or v20).
- **npm**: Comes with Node.js.

## Installation

1.  **Unzip the project**: Extract the contents of the zip file to a folder on your computer.
2.  **Open a terminal**: Navigate to the project root directory (where `package.json` is located).
3.  **Install dependencies**: Run the following command:
    ```bash
    npm install
    ```

## Running Storybook

Storybook is used to view and develop components in isolation.

1.  **Start Storybook**:
    ```bash
    npm run storybook
    ```
    This will start the Storybook server, usually at `http://localhost:6006`.

2.  **Build Storybook (Static)**:
    If you want to build a static version of Storybook:
    ```bash
    npm run story:build
    ```
    The output will be in the `storybook-static` directory.

## Running the Application

To run the Next.js application locally:

1.  **Start the development server**:
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:3000`.

## Recent Fixes & Configuration Notes

If you encounter issues, please note the following configurations that were recently fixed:

-   **Storybook Aliases**: The `.storybook/main.ts` file has been configured to correctly map `@components` to `src/components`.
-   **Global Styles**: Global styles are defined in `src/assets/styles/globals.css`. The default background color has been set to `#F5E600`.
-   **Component Mocks**: Mock data for components (like `TextHighlight`, `Accordion`, `ImageGallery`) is located in `src/mocks/components`.

## Troubleshooting

-   **Import Errors**: If you see errors like `Failed to resolve import`, check `tsconfig.json` and `.storybook/main.ts` to ensure path aliases are consistent.
-   **Missing Components**: If a component fails to render, check if it has a corresponding mock definition in `src/mocks/components`.
