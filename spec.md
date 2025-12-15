# Specification Document: Vibrant Questionnaire System

## 1. Overview
A local-first, privacy-focused questionnaire system designed for ordinary users. It features a high-energy, vibrant UI and emphasizes positive reinforcement through animation.

## 2. User Stories
*   **US-1**: As a user, I want to create a new questionnaire with a title and description so that I can start collecting data.
*   **US-2**: As a user, I want to see a list of my existing questionnaires so that I can manage them.
*   **US-3**: As a user, I want to delete a questionnaire I no longer need to keep my workspace clean.
*   **US-4**: As a user, I want to feel encouraged by a large animation when I successfully create a questionnaire.
*   **US-5**: As a user, I want to know that my data is stored locally and not uploaded to any cloud server.

## 3. Functional Requirements

### 3.1 Questionnaire Management
*   **Create**:
    *   System shall provide a form to input Title (required) and Description (optional).
    *   Upon submission, a new questionnaire object is created in the local store.
*   **List**:
    *   System shall display all locally stored questionnaires in a grid or list view.
    *   Each item shall show the Title, Description preview, status, and creation date.
*   **Delete**:
    *   System shall allow deleting a questionnaire.
    *   Deletion must be permanent (remove from local store).

### 3.2 Data Persistence
*   All data must be stored in the browser's `localStorage` (or IndexDB).
*   No network requests shall be made for saving data.
*   Application must initialize with a set of "Mock Data" if the storage is empty, to demonstrate the UI.

## 4. Non-Functional Requirements

### 4.1 UI/UX Design ("Vibrant")
*   **Visual Style**:
    *   High saturation color palette (e.g., Violet, Pink, Orange gradients).
    *   Glassmorphism effects (translucent backgrounds with blur) for cards and containers.
    *   Rounded corners (large radii, e.g., `rounded-2xl` or `rounded-3xl`).
*   **Animation**:
    *   **Encouragement**: A full-screen or substantial "Confetti" or "Celebration" animation must trigger immediately after the "Create" action is successful.
    *   **Transitions**: Smooth layout transitions when items are added or removed from the list.
    *   **Interactions**: Buttons and cards should have bouncy/springy hover and tap effects.

### 4.2 Performance
*   First Contentful Paint (FCP) under 1.0s.
*   Animations must run at 60fps.

## 5. Core Data Model

```typescript
/**
 * Represents a single question within a questionnaire.
 */
interface Question {
  id: string; // UUID
  type: 'text' | 'choice' | 'rating';
  title: string;
  options?: string[]; // Only for 'choice' type
  required: boolean;
}

/**
 * The main Questionnaire entity.
 */
interface Questionnaire {
  id: string; // UUID
  title: string;
  description: string;
  createdAt: number; // Timestamp
  updatedAt: number; // Timestamp
  status: 'draft' | 'published' | 'archived';
  questions: Question[];
}

/**
 * Service Contract for Data Persistence
 */
interface IStorageService {
  getAll(): Promise<Questionnaire[]>;
  getById(id: string): Promise<Questionnaire | null>;
  create(data: Omit<Questionnaire, 'id' | 'createdAt' | 'updatedAt'>): Promise<Questionnaire>;
  delete(id: string): Promise<void>;
}
```
