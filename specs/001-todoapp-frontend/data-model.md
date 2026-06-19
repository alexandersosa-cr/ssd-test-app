# Data Model: TodoApp Frontend

## Entities

- **TodoList**
  - `id` (string): unique identifier (e.g., UUID or timestamp-based)
  - `title` (string): list name
  - `createdAt` (ISO timestamp)
  - `updatedAt` (ISO timestamp)

- **TodoItem**
  - `id` (string): unique identifier
  - `listId` (string): foreign key referencing `TodoList.id`
  - `title` (string): short item title (required)
  - `description` (string): optional small description
  - `completed` (boolean): checked state
  - `createdAt` (ISO timestamp)
  - `updatedAt` (ISO timestamp)

## Storage Shape (localStorage)

Store a single top-level key `todoapp:data` containing an object:

```json
{
  "lists": [ { /* TodoList objects */ } ],
  "items": [ { /* TodoItem objects */ } ]
}
```
