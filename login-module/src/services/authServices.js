const FAKE_USER = {
  username: 'testuser',
  password: 'Password@123',
//   token: 'fake-jwt-token',
};

export function loginUser({ username, password }) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username === FAKE_USER.username && password === FAKE_USER.password) {
                resolve({ success: true, message: 'Login successful' });
            } else {
                reject({ success: false, message: 'Invalid username or password' });
            }
        }, 1000); // Simulate a 1-second delay for the fake API call
    });
}   



