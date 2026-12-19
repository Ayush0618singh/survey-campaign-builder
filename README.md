# Survey Studio — Survey Campaign Builder

Survey Studio is a responsive web application that allows users to create, customize, and preview survey campaigns in real time. It provides a simple interface for managing survey content, configuring question styles, and interacting with a live mobile preview.


## Live Demo

- Live Application: https://survey-campaign-builder-chi-lyart.vercel.app/
- GitHub Repository: https://github.com/Ayush0618singh/survey-campaign-builder

## Features

### Content Configuration

- Dynamically create and manage survey questions.
- Edit question titles and descriptions.
- Add and remove answer options.
- Maintain a minimum of two options per question.
- Enable or disable additional comments.
- Customize submit button text.
- Configure conditional navigation based on selected answers.

### Styling Configuration

- Customize background colors and corner radius.
- Configure font family, size, weight, style, and alignment.
- Adjust margins, spacing, and option dimensions.
- Choose between radio, checkbox, filled, and alternative option layouts.
- Customize selected and unselected options.
- Style CTA buttons and additional comment fields.
- Customize the close button and upload a custom close icon.
- Configure backdrop color, opacity, and display delay.

### Thank You Page

- Enable or disable the thank you page.
- Customize the title, description, and CTA button.
- Upload PNG, JPG, JPEG, GIF, and Lottie JSON animations.
- Adjust media dimensions and styling.
- Configure optional URL redirection.

### Live Mobile Preview

- Instantly reflects changes made in the Content and Styling tabs.
- Supports interactive answer selection and survey navigation.
- Displays additional comments and conditional redirects.
- Automatically switches to the question being edited.
- Supports direct page navigation and survey restart.
- Provides Fit Screen and Actual Size preview modes.
- Responsive interface for desktop and mobile devices.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js | User interface and component management |
| JavaScript | Application logic |
| Vite | Development server and production build |
| CSS | Styling and responsive layouts |
| Lucide React | UI icons |
| Lottie React | Animation rendering |
| Vercel | Application hosting |

## Project Structure

```text
survey-campaign-builder/
├── src/
│   ├── components/
│   │   ├── ContentEditor.jsx
│   │   ├── Controls.jsx
│   │   ├── StyleEditor.jsx
│   │   └── MobilePreview.jsx
│   ├── App.jsx
│   ├── config.js
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── smoke.py
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Ayush0618singh/survey-campaign-builder.git
```

### 2. Navigate to the project directory

```bash
cd survey-campaign-builder
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:5173
```

## How It Works

The application is divided into three main sections: Content Editor, Styling Editor, and Live Mobile Preview.

React state is used to manage survey configuration and synchronize changes between the editors and the preview. Whenever a user updates a question, option, or styling property, the mobile preview reflects the change immediately without requiring a page refresh.

Reusable components are used for form fields and styling controls to keep the application organized and maintainable.

The preview maintains separate state for selected answers, comments, and survey navigation.

## Testing

The application has been tested for the following functionalities:

- Dynamic question creation and removal.
- Adding and deleting survey options.
- Real-time content and styling updates.
- Additional comments and conditional navigation.
- Thank you page and media uploads.
- Multiple answer selection in checkbox mode.
- Display delay and survey restart.
- Responsive layout and mobile preview navigation.

An optional automated browser smoke test is available in the `tests` directory using Playwright.

## Production Build

To create a production build, run:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Deployment

The application can be deployed on Vercel using the following configuration:

- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

## Current Scope

Survey Studio is a frontend-only application. Survey configuration and responses are managed using React state, and uploaded media remains within the browser during the session. No backend or database is required to run the application.

## Author

**Ayush Kumar Singh**

- GitHub: https://github.com/Ayush0618singh
- LinkedIn: https://www.linkedin.com/in/ayush-singh0618