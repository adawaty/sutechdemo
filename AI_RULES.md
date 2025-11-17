# AI Rules for Elsewedy University of Technology App

This document outlines the core technologies used in this application and provides guidelines for their usage to ensure consistency, maintainability, and adherence to best practices.

## Tech Stack Description

*   **Frontend Framework**: React (version 19) with TypeScript for building dynamic and interactive user interfaces.
*   **Routing**: React Router for efficient client-side navigation and managing application routes.
*   **Styling**: Tailwind CSS for a utility-first approach to styling, ensuring responsive and consistent designs across the application. PostCSS and Autoprefixer are used for processing CSS.
*   **UI Components**: Shadcn/ui for pre-built, accessible, and customizable UI components, leveraging Radix UI primitives.
*   **Icons**: Lucide React for a comprehensive and easily customizable set of SVG icons.
*   **Backend/API**: Hono, a lightweight and fast web framework, is used for building API endpoints within the Cloudflare Worker environment.
*   **Data Validation**: Zod for robust schema validation, applied to both frontend forms and backend API requests.
*   **Build Tool**: Vite for a lightning-fast development server and optimized production builds.
*   **Cloudflare Integration**: Cloudflare Workers and Wrangler for serverless function deployment and environment management.
*   **Platform Specifics**: Mocha platform plugins and services for specific platform integrations and functionalities.

## Library Usage Rules

To maintain a clean, efficient, and scalable codebase, please adhere to the following rules when developing:

*   **React & TypeScript**:
    *   All new frontend code must be written using React and TypeScript (`.tsx` or `.ts` files).
    *   Prioritize functional components and React hooks.
*   **Routing**:
    *   Use `react-router` for all client-side navigation.
    *   All main application routes should be defined and managed within `src/react-app/App.tsx`.
*   **Styling**:
    *   **Primary Styling**: Always use Tailwind CSS utility classes for styling components.
    *   **Responsiveness**: Ensure all designs are responsive and adapt well to various screen sizes using Tailwind's responsive utilities.
    *   **Custom CSS**: Avoid creating custom CSS files or inline styles unless absolutely necessary for highly specific, non-Tailwind-achievable styles.
*   **Icons**:
    *   Use icons from the `lucide-react` library for all icon needs.
*   **UI Components**:
    *   **Shadcn/ui Preference**: Always prioritize using components from the `shadcn/ui` library for common UI elements (e.g., buttons, forms, dialogs, cards).
    *   **New Components**: If a required UI element is not available in `shadcn/ui` or requires significant custom logic, create a new, small, and focused component in `src/react-app/components/`.
*   **Backend (Cloudflare Worker)**:
    *   Use `Hono` for defining API routes and handling requests in `src/worker/index.ts`.
    *   Utilize `@hono/zod-validator` for validating incoming request data against `Zod` schemas.
*   **Data Validation**:
    *   Use `Zod` for defining schemas and validating data for both frontend forms and backend API inputs.
    *   Shared types and schemas should reside in `src/shared/types.ts`.
*   **File Structure**:
    *   **Pages**: Top-level page components should be placed in `src/react-app/pages/`.
    *   **Components**: Reusable UI components should be placed in `src/react-app/components/`.
    *   **Utilities**: Helper functions or non-component logic should be placed in appropriate `src/react-app/utils/` subdirectories.
*   **Error Handling**:
    *   Do not implement `try/catch` blocks for general error handling unless explicitly requested. Allow errors to propagate for centralized handling.
*   **User Feedback**:
    *   Use `shadcn/ui`'s Toast component to provide clear and concise feedback to the user for important events (e.g., success messages, warnings, errors).