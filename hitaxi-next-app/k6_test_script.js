import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';

const BASE_URL = __ENV.BASE_URL || 'https://localhost:7217/api';
const TEST_EMAIL = __ENV.TEST_EMAIL || 'testuser@example.com';
const TEST_PASSWORD = __ENV.TEST_PASSWORD || 'TestPassword123!';

export const options = {
  scenarios: {
    spike: {
      executor: 'ramping-vus',
      stages: [
        { duration: '2m', target: 1000 }, // Ramp-up to simulate spike
        { duration: '1m', target: 1000 }, // Maintain spike
        { duration: '2m', target: 0 }, // Ramp-down
      ],
    },
    smoke: {
      executor: 'constant-vus',
      vus: 10,
      duration: '1m',
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'], // HTTP error rate <1%
    http_req_duration: ['p(95)<500'], // 95% of requests <500ms
  },
};

export default function () {
  group('Auth Controller Stress Test', () => {
    // Generate unique test data
    const uniqueId = Date.now() + __VU;
    const testEmail = `perf${uniqueId}@example.com`;

    // Test Registration
    const registerRes = http.post(
      `${BASE_URL}/auth/register`,
      JSON.stringify({
        email: testEmail,
        password: TEST_PASSWORD,
        rememberMe: false,
        isDriver: false,
        isCustomerService: false,
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );

    check(registerRes, {
      'Registration successful': (r) => r.status === 200,
      'Received JWT token': (r) => !!r.json('token'),
    });

    // Test Login
    const loginRes = http.post(
      `${BASE_URL}/auth/login`,
      JSON.stringify({
        email: testEmail,
        password: TEST_PASSWORD,
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );

    const authToken = loginRes.json('token');
    check(loginRes, {
      'Login successful': (r) => r.status === 200,
      'Valid JWT received': (r) => !!r.json('token'),
    });

    // Test Authenticated Endpoint
    const userRes = http.get(`${BASE_URL}/auth/user`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        'Content-Type': 'application/json',
      },
    });

    check(userRes, {
      'User info retrieved': (r) => r.status === 200,
      'Valid user data': (r) => !!r.json('user.email'),
    });

    // Test Email Verification Flow
    const verificationRes = http.post(`${BASE_URL}/send-verification-link/${testEmail}`);

    check(verificationRes, {
      'Verification email sent': (r) => r.status === 200,
    });

    // Test Password Reset Flow
    const resetRequest = http.post(
      `${BASE_URL}/auth/forget-password`,
      JSON.stringify({
        email: testEmail,
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );

    check(resetRequest, {
      'Password reset initiated': (r) => r.status === 200,
    });

    sleep(1); // Simulate user think time
  });
}

export function handleSummary(data) {
  return {
    'stress-test.html': htmlReport(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
  };
}
