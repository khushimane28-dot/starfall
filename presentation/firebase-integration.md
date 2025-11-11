
# Firebase Integration

## Authentication

- We are using Firebase Authentication to allow users to sign in with their Google account.
- This provides a secure and easy way for users to sign in to our app.
- The user's authentication status is tracked using the `onAuthStateChanged` listener.

## Firestore

- We are using Firestore to store user progress data.
- This allows users to access their progress from any device.
- The data is stored in a collection called `progress`, with each document representing a user's progress.
- The document ID is the user's UID from Firebase Authentication.

## Real-time Updates

- We are using real-time updates to keep the user's progress in sync across all devices.
- This is done by using the `onSnapshot` listener to listen for changes to the user's progress document.
- When a change is detected, the UI is updated automatically.
