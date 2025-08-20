# React Component Library Assignment

This project contains two UI components, `InputField` and `DataTable`, built with React, TypeScript, and Tailwind CSS. The components are documented using Storybook.

## Tech Stack
- React
- TypeScript
- Tailwind CSS
- Storybook
- Vite

## Project Setup

1.  Clone the repository:
    ```bash
    git clone <your-repo-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd react-component-assignment
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

## Available Scripts

- `npm run dev`: Runs the main application.
- `npm run storybook`: Starts the Storybook server for component development and documentation.
- `npm run build-storybook`: Builds the static Storybook site for deployment.

## Approach Taken

### [cite_start]Folder Structure [cite: 64]
Each component resides in its own folder under `src/components`. This folder contains the component file (`.tsx`) and its corresponding Storybook file (`.stories.tsx`), promoting modularity and scalability.

### Component Design
- **InputField**: Built to be highly flexible using props for different states (disabled, invalid, loading), variants, and sizes. The `clsx` utility is used to conditionally apply Tailwind CSS classes for clean and maintainable styling.

- **DataTable**: Uses generics (`<T>`) for type-safety with any data structure. State is managed internally for sorting and row selection using React hooks (`useState`, `useMemo`). `useMemo` is used to optimize sorting performance by only recalculating when data or sort configuration changes.