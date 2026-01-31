# Chat Assistant Application (Angular + NgRx)

## Project Overview
This is a simple Chat Assistant application built using Angular with NgRx for state management.  
The application allows users to send messages through a chat interface.  
State management is handled using NgRx Store and Reducers, and unit testing is implemented for core parts of the application.



## Technologies Used
- Angular (Standalone Components)
- NgRx Store
- RxJS
- TypeScript
- HTML & CSS
- Angular Testing Utilities (ng test)



## Features
- Chat UI with input box and send button
- User messages stored and displayed using NgRx Store
- Centralized state management using Reducers
- Unit testing for:
  - Chat Component
  - Chat Reducer
- Clean project structure following Angular best practices

> Note: Bot reply logic using NgRx Effects was attempted but not included in the final working version to maintain application stability.



## Project Structure (Important Files)
src/app/
├── chat/
│ ├── chat.ts
│ ├── chat.html
│ ├── chat.spec.ts
│
├── store/chat/
│ ├── chat.actions.ts
│ ├── chat.reducer.ts
│ ├── chat.reducer.spec.ts
│ ├── chat.model.ts
│
├── app.ts
├── app.config.ts
└── main.ts




##  How to Run the Project
```bash
npm install
ng serve --open


The application will open in the browser at:

http://localhost:4200

##  Running Unit Tests:
ng test

Test Coverage Includes:

-Chat Component creation test

-Chat Reducer state update test

All tests pass successfully.


## Screenshots:

Screenshots of the running application and test results are included in the screenshots/ folder.

## Conclusion:

This project demonstrates:

-Angular standalone components

-NgRx-based state management

-Proper unit testing practices

-Clean and maintainable code structure



