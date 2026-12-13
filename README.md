# ExamPlan

### Smart Study Timetable Generator & Exam Preparation Planner

**ExamPlan** is a lightweight study-planning application designed to help students organize their exam preparation more effectively.

By considering upcoming examination dates and individual subject difficulty levels, ExamPlan generates a structured daily study timetable to help students distribute their available study time and prepare systematically.

Built with simplicity, accessibility, and productivity in mind, ExamPlan works directly in the browser without requiring external APIs, databases, or complicated installation procedures.

---

## Overview

Preparing for multiple examinations can be challenging, especially when students have different subjects, varying difficulty levels, and limited preparation time.

ExamPlan simplifies the planning process by allowing students to enter their examination dates and subject difficulty levels.

Using this information, the application generates a daily study timetable that helps students organize their preparation according to upcoming exams and the relative difficulty of their subjects.

The goal is to make study planning more structured, manageable, and accessible.

## Key Features

- **Exam Date Management:** Add upcoming examination dates.
- **Subject Management:** Organize subjects for examination preparation.
- **Difficulty-Based Planning:** Consider subject difficulty when generating study schedules.
- **Automatic Timetable Generation:** Generate a structured daily study plan.
- **Daily Study Allocation:** Distribute available study time across subjects.
- **Exam Preparation Tracking:** Organize preparation around examination deadlines.
- **Simple Interface:** Manage study schedules without unnecessary complexity.
- **Instant Generation:** Generate timetables directly in the browser.
- **Privacy-Friendly:** No external API keys or database required.
- **Lightweight Architecture:** Built using HTML, CSS, and JavaScript.
- **Automated Testing:** Includes unit tests for core scheduling logic.
- **Easy Deployment:** Host the application free using GitHub Pages.

## How It Works

ExamPlan follows a straightforward study-planning workflow.

1. **Add Subjects:** Enter the subjects you need to prepare for.
2. **Set Exam Dates:** Provide the examination date for each subject.
3. **Choose Difficulty Levels:** Indicate how challenging each subject is.
4. **Generate Timetable:** Let ExamPlan organize your available study time.
5. **Follow Your Schedule:** Use the generated timetable to structure your daily preparation.

## Smart Scheduling Approach

ExamPlan uses examination dates and subject difficulty levels as inputs for generating a study timetable.

The scheduling approach aims to:

- Prioritize subjects with approaching examinations.
- Consider the relative difficulty of each subject.
- Distribute available preparation time.
- Create a structured daily study schedule.
- Help students organize their preparation more effectively.

The generated timetable is intended as a planning aid. Students can adjust their schedules according to their individual learning needs and available time.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Scheduling logic and interactions |
| Node.js | Running automated tests |
| npm | Test command execution |
| GitHub Pages | Free static hosting |

## Project Architecture

ExamPlan follows a modular architecture that separates scheduling logic from user-interface functionality.

```text
examplan/
│
├── index.html       # Main application interface
├── style.css        # Application styling
├── core.js          # Study scheduling logic
├── app.js           # User interface interactions
├── core.test.js     # Unit tests for core logic
├── package.json     # Project metadata and test scripts
├── LICENSE          # MIT License
└── README.md        # Project documentation
```

### Core Components

**1. index.html**

Provides the structure of the ExamPlan application and its user-facing interface.

**2. style.css**

Controls the application's visual appearance, layout, typography, and responsive styling.

**3. core.js**

Contains the main study scheduling and timetable generation logic.

This module is designed to operate independently in both browser and Node.js environments.

**4. app.js**

Handles user interactions, subject inputs, examination dates, difficulty selections, and timetable presentation.

**5. core.test.js**

Contains automated unit tests to verify the correctness of the core scheduling logic.

## Getting Started

ExamPlan does not require a complicated installation process.

### Requirements

- A modern web browser.
- Node.js 20 or newer (only for running automated tests).
- Git (optional).

### Run Locally

1. Download or clone the repository.
2. Open the project folder.
3. Locate `index.html`.
4. Open the file in your browser.

No backend server, API configuration, database connection, or build process is required.

### Clone the Repository

```bash
git clone https://github.com/manikanta-67/examplan.git
```

```bash
cd examplan
```

Open `index.html` in your browser.

## Running Tests

ExamPlan includes automated tests for its core scheduling logic.

Ensure Node.js 20 or newer is installed.

Run:

```bash
npm test
```

The test suite helps verify the scheduling calculations independently of the user interface.

## Deployment with GitHub Pages

ExamPlan can be hosted free using GitHub Pages.

### Deployment Instructions

1. Open the repository on GitHub.
2. Navigate to **Settings**.
3. Select **Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/ (root)` folder.
7. Click **Save**.

GitHub Pages will publish the application as a static website.

No backend hosting or server configuration is required.

## Privacy & Security

ExamPlan is designed to operate without backend infrastructure.

- No API keys are required.
- No database is required.
- No account registration is necessary.
- No external scheduling API is required.
- Timetable calculations run locally in the browser.

Avoid entering sensitive personal information when using the application on shared devices.

## Design Philosophy

ExamPlan is built around three principles.

**Organization**

Help students organize their examination preparation through structured daily schedules.

**Simplicity**

Make study timetable generation accessible without complicated setup procedures.

**Productivity**

Encourage consistent preparation through clear and manageable study plans.

## Potential Future Improvements

Possible future enhancements include:

- Subject-wise study progress tracking.
- Customizable daily study hours.
- Break scheduling.
- Revision reminders.
- Interactive calendar view.
- Exportable study timetables.
- Exam countdown indicators.
- Study completion statistics.
- More flexible scheduling preferences.

These are potential improvements and are not necessarily implemented in the current version.

## Contributing

Bug reports, suggestions, documentation improvements, and code contributions are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Run the available tests.
5. Submit a pull request explaining your contribution.

Please maintain the existing lightweight architecture and avoid unnecessary dependencies.

## License

ExamPlan is distributed under the **MIT License**.

You are free to use, modify, distribute, and build upon this project according to the terms of the license.

See the `LICENSE` file for complete details.

---

## Project Information

| Property | Details |
|---|---|
| Project Name | ExamPlan |
| Category | Education / Productivity |
| Architecture | Client-side application |
| Frontend | HTML5, CSS3, JavaScript |
| Core Logic | JavaScript |
| Testing | Node.js |
| Database | Not required |
| External APIs | Not required |
| Build Process | Not required |
| Hosting | GitHub Pages |
| License | MIT |

---

### Plan smarter. Prepare better. Make every study day count.

**Developed by Koomal Kumar**

**HEILOS.TECH**

*Engineering Tomorrow.*
