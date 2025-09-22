describe('Demoblaze API Tests', () => {
  const baseUrl = 'https://api.demoblaze.com';

  it('should create a new user successfully', () => {
    // Use a unique username to avoid conflicts in subsequent runs
    const uniqueUser = `testuser_${Date.now()}`;

    cy.request('POST', `${baseUrl}/signup`, {
      username: uniqueUser,
      password: 'Password123'
    }).then((response) => {
      // Even though the API may always return 200, we check the response body for success indicators
      expect(response.status).to.eq(200);
      expect(response.body).to.contain('Success');
    });
  });

  it('should not allow creation of an already existing user', () => {
    const existingUser = 'fixedUser';

    // First create the user to ensure it exists
    cy.request('POST', `${baseUrl}/signup`, {
      username: existingUser,
      password: 'Password123'
    });

    // Attempt to create the same user again
    cy.request('POST', `${baseUrl}/signup`, {
      username: existingUser,
      password: 'Password123'
    }).then((response) => {
      expect(response.status).to.eq(200);
      // The API typically responds with "This user already exist."
      expect(response.body).to.contain('exist');
    });
  });

  it('should login successfully with valid credentials', () => {
    const user = `validuser_${Date.now()}`;
    const password = 'Password123';

    // First register the user
    cy.request('POST', `${baseUrl}/signup`, {
      username: user,
      password: password
    });

    // Then attempt to login with the same credentials
    cy.request('POST', `${baseUrl}/login`, {
      username: user,
      password: password
    }).then((response) => {
      expect(response.status).to.eq(200);
      // A successful login response usually contains "Auth_token"
      expect(response.body).to.contain('Auth_token');
    });
  });

  it('should fail to login with invalid credentials', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/login`,
      body: {
        username: 'nonexistentuser',
        password: 'wrongPassword'
      },
      failOnStatusCode: false // The API may still return 200 even for errors
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.contain('User does not exist');
    });
  });
});
