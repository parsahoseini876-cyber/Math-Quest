# MathQuest System Architecture

## 1. High-Level Architecture
The application follows a standard Single Page Application (SPA) architecture, designed for minimal latency and high interactivity.

*   **Presentation Layer (Frontend):** React 18 application built with TypeScript. It handles all user interactions, state management, and view routing. Tailwind CSS provides the styling engine.
*   **Service Layer:**
    *   **AI Service:** Directly connects to Google's Gemini API (`gemini-2.5-flash`) to generate questions dynamically based on input parameters (Grade, Topic). This acts as an "Infinite Question Bank".
    *   **Data Service (Mock):** A mock store simulates a database connection. In a production environment, this would connect to a REST or GraphQL API (e.g., Node.js + PostgreSQL or Firebase).
*   **Infrastructure:** Web-based, requiring no installation. Deployed via static hosting (Vercel/Netlify/S3).

## 2. Data Flow
1.  **User Login:** User selects a role (Student/Teacher). The state is updated in `App.tsx`.
2.  **Quiz Generation:**
    *   Student selects a Topic/Week.
    *   `App` calls `geminiService.generateQuizQuestions`.
    *   Gemini API returns structured JSON.
    *   Questions are hydrated into the `QuizPlayer` component.
3.  **Quiz Execution:**
    *   Student answers questions locally.
    *   `QuizPlayer` tracks score and streak state.
4.  **Completion:**
    *   Final results are aggregated.
    *   Results are (conceptually) sent to the Analytics module (Teacher Dashboard).

## 3. Scalability & Future Improvements
*   **Database:** Replace mock data with Supabase or Firebase for real-time leaderboard syncing.
*   **AI:** Use Gemini's `caching` feature for frequent topics to reduce latency and costs.
*   **Teacher Mode:** Implement `gemini-pro` to generate detailed pedagogical reports based on student error patterns.
