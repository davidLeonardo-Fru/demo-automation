# Demo Automation Project

This repository contains the resolution of the two required exercises:

1. **End-to-End Automation (Option 2)**  
   Site: [https://www.saucedemo.com](https://www.saucedemo.com)  
   Automated flow implemented with **Cypress**:  
   - Login with `standard_user` / `secret_sauce`  
   - Add two products to the shopping cart  
   - View the cart  
   - Complete the checkout form  
   - Finalize the purchase and validate the confirmation message: `THANK YOU FOR YOUR ORDER`

2. **API Testing (Option 1)**  
   Site: [https://www.demoblaze.com](https://www.demoblaze.com)  
   Endpoints under test:  
   - `POST /signup`  
   - `POST /login`  
   Scenarios validated:  
   - Create a new user in signup  
   - Attempt to create an already existing user  
   - Successful login with valid credentials  
   - Failed login with invalid credentials  

---

## Project Structure
```
demo-automation-project/
├─ cypress/
│  ├─ fixtures/       # Test data (users, checkout details)
│  ├─ e2e/            # Cypress specs (E2E and APIs)
│  └─ support/        # Cypress configuration and custom commands
├─ README.md
├─ README_tests_quick_run.txt
├─ conclusions_e2e.txt
├─ conclusions_api.txt
├─ package.json
├─ cypress.config.js
```

---

## Requirements
- Node.js 14+ (Node 16+ recommended)  
- npm 6+  

---

## Execution
Install dependencies:
```bash
npm install
```

Run all tests:
```bash
npm run test:all
```

Run only E2E tests:
```bash
npm run test:e2e
```

Run only API tests:
```bash
npm run test:api
```

Run interactively with Cypress UI:
```bash
npm run cypress:open
```

---

## Reports
Cypress automatically generates screenshots and videos during test execution:  
- `cypress/screenshots`  
- `cypress/videos`  

---

## Notes
- Demoblaze user creation can fail if the same username is reused. The `users.json` fixture can be modified to include unique identifiers such as timestamps.  
- For Saucedemo, `data-test` attributes were used to build stable selectors that are resilient to UI changes.  
