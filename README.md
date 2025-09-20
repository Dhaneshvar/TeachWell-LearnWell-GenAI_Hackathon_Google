# TeachWell-LearnWell

<img src='./docs/Logo.png'>

Unlock the power of storytelling with Gen AI. Create engaging, visually rich narratives for your students or embark on a magical learning journey.

## About The Project

TeachWell-LearnWell is a generative AI-powered educational platform designed to bridge the gap between teaching and learning through interactive storytelling. It provides separate, tailored experiences for teachers and students.

**For Teachers:** A suite of tools to create dynamic lesson content, from generating entire presentations from documents to visualizing story scenes in real-time.

**For Students:** An engaging portal to consume stories, track learning progress, and get help from a dedicated AI learning assistant.

## Key Features

### Teacher Dashboard
- **Real-time Storytelling Canvas:** Describe a scene, and watch as AI generates a vibrant, storybook-style illustration in real-time.
- **PPT Slide Generator:** Paste in document content, and automatically generate a downloadable PowerPoint presentation complete with text summaries and AI-generated background images.

### Student Dashboard
- **My Progress:** A dashboard to track learning stats like stories completed, activity streaks, and badges earned.
- **Story Feed:** An interactive feed to view and read through the stories and comics created by teachers.
- **Learning Hub:** A dedicated AI chatbot assistant to answer questions and provide help with learning materials.

## Built With

*   [Next.js](https://nextjs.org/) - React Framework
*   [React](https://reactjs.org/) - UI Library
*   [Genkit](https://firebase.google.com/docs/genkit) - AI Framework
*   [ShadCN UI](https://ui.shadcn.com/) - Component Library
*   [Tailwind CSS](https://tailwindcss.com/) - CSS Framework

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (v18 or later)
*   npm

### Installation

1.  **Set up Environment Variables:**
    Create a `.env` file in the root of the project and add your API keys. You can get these for free from their respective platforms.

    ```bash
    # Hugging Face API Token for the Real-time Storytelling Canvas
    # Get one here: https://huggingface.co/settings/tokens
    HF_API_TOKEN="hf_..."

    # Google/YouTube API Key for the Learning Chatbot's video search feature
    # Get one here: https://console.cloud.google.com/apis/credentials
    YOUTUBE_API_KEY="AIza..."

    GEMINI_API_KEY=AIz.....

    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

### Running the Application

1.  **Run the Genkit AI flows:**
    Open a terminal and run the following command to start the Genkit development server:
    ```sh
    npm run genkit:dev
    ```

2.  **Run the Next.js development server:**
    Open a second terminal and run the following command:
    ```sh
    npm run dev
    ```

3.  Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

Deployed Version:

Public Preview: https://studio.firebase.google.com/studio-216369180