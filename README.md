# Character Counter

## Project Overview

This project is an interactive Character Counter application built with React, TypeScript, Vite, and Tailwind CSS. It allows a user to type inside a text area and see their writing statistics update immediately.

The purpose of this lab was to practice React state management, event handling, typed props, callbacks, and communication between components.

## Features

- Counts characters in real time
- Counts words in real time
- Calculates estimated reading time
- Shows progress toward a word-count goal
- Shows progress toward a reading-time goal
- Displays a warning when the maximum word count is exceeded
- Handles empty input and extra spaces
- Uses a responsive layout
- Uses typed React props and callbacks

## Technologies Used

- React
- TypeScript
- Vite
- Tailwind CSS

## Project Structure

```text
src/
├── components/
│   ├── CharacterCounter/
│   │   └── CharacterCounter.tsx
│   ├── StatsDisplay/
│   │   └── StatsDisplay.tsx
│   └── TextInput/
│       └── TextInput.tsx
├── types/
│   └── index.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Components

### TextInput

The `TextInput` component contains the text area. It listens for changes while the user types and sends the new text to the parent component through a callback function.

### StatsDisplay

The `StatsDisplay` component receives the statistics through props. It displays the character count, word count, and estimated reading time.

### CharacterCounter

The `CharacterCounter` component manages the main state of the application. It receives the text from `TextInput`, calculates the statistics, and passes the results to `StatsDisplay`.

## Example Usage

```tsx
<CharacterCounter
  minWords={25}
  maxWords={100}
  targetReadingTime={1}
/>
```

The optional props allow the word-count and reading-time goals to be changed.

## Reading-Time Calculation

The application uses an average reading speed of 200 words per minute.

```ts
readingTime = wordCount / 200;
```

## How to Run the Project

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

## Build Check

To check the project for build errors, run:

```bash
npm run build
```

The project was tested successfully and completed the production build without errors.

## Reflection Questions

### 1. How did you handle state updates when the text changed?

I created a callback function called `handleTextChange`. Whenever the user types in the text area, the `TextInput` component sends the new text to the `CharacterCounter` component. The function then updates the text and statistics state.

### 2. What considerations did you make when calculating reading time?

I calculated reading time using an average reading speed of 200 words per minute. I also made sure empty input returned a reading time of zero.

### 3. How did you ensure the UI remained responsive during rapid text input?

The statistics are calculated and updated immediately whenever the text changes. I also used `useCallback` so the event-handling function does not need to be recreated during every render.

### 4. What challenges did you face when implementing the statistics calculations?

One challenge was making sure empty input and extra spaces were handled correctly. I used `trim()` and `split(/\s+/)` so blank spaces would not be counted as words.

## What I Learned

This project helped me better understand how React components work together. I learned how to manage state with `useState`, handle user input, send information through callback functions, and use TypeScript interfaces to correctly type component props.