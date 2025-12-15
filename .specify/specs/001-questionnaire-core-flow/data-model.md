# Phase 1: Data Model & Contracts

## Entities

### `Questionnaire`
*   **id**: `string` (UUID or Date.now string for MVP)
*   **title**: `string` (Max 100 chars)
*   **description**: `string` (Optional, Max 500 chars)
*   **createdAt**: `number` (Timestamp)
*   **status**: `'draft' | 'published'` (Default 'published' for MVP)
*   **questions**: `Question[]`

### `Question`
*   **id**: `string`
*   **type**: `'text' | 'choice'` (Restricted by MVP scope)
*   **title**: `string`
*   **options**: `string[]` (Only if type === 'choice')

## Storage Contract (`src/services/storage.ts`)

```typescript
interface IStorageService {
  /**
   * Retrieves all questionnaires from LocalStorage.
   * Returns empty array if none found or error.
   */
  getQuestionnaires(): Questionnaire[];

  /**
   * Adds a new questionnaire.
   * @throws Error if storage is full.
   */
  addQuestionnaire(q: Questionnaire): Questionnaire[];

  /**
   * Permanently removes a questionnaire.
   */
  deleteQuestionnaire(id: string): Questionnaire[];
}
```
