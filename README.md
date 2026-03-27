# Usagi Test Demo

[![usagi-test npm package](https://img.shields.io/npm/v/usagi-test.svg?label=usagi-test%20framework)](https://www.npmjs.com/package/usagi-test)

This is a comprehensive showcase project demonstrating the capabilities of the [Usagi Test](https://github.com/raymondcleung/usagi-test) framework for API integration testing.

## 🚀 Features Demonstrated

### Dual Mode Testing
- **Integration Mode**: Test external APIs over the internet using standard base URLs.
- **Unit Mode**: Pass Express applications directly into the request builder to test them in-memory without spinning up a live server.

### Authentication Modes
- **Bearer Token Authentication**: Secure API calls with JWT tokens
- **Basic Authentication**: Username/password authentication
- **Public Requests**: Clean requests without authentication headers

### Network Interception & Mocking
- **MSW Integration**: Mock external APIs at the network level
- **Dynamic Responses**: Conditional mocking based on request parameters
- **Third-party API Simulation**: Stripe, GitHub, and custom service mocking

### Test Data Generation
- **Embedded Faker**: Generate realistic test data without external dependencies
- **Comprehensive Data Types**: Names, emails, addresses, products, and more
- **Customizable Generation**: Control data ranges and formats

### Resilience & Async Testing
- **Smart Retry Logic**: Exponential backoff for flaky operations
- **Wait Utilities**: Polling for eventual consistency
- **Sleep Functions**: Controlled delays in test execution

### Advanced Testing Patterns
- **Relational Data Testing**: Testing interconnected API resources
- **Filtering & Pagination**: Complex query parameter testing
- **Full Lifecycle Testing**: End-to-end user journey validation

## 🛠️ Running the Tests

```bash
# Install dependencies
npm install

# Run all tests in watch mode
npm test

# Run tests with debug logging (Shows Usagi Intercept Traces)
npm run test:debug

# Run tests for CI (with JUnit output)
npm run test:ci

# Run specific test pattern
npm run test:tag "SMOKE"
```

## 📁 Test Structure

- `auth-modes.test.ts` - Authentication strategy examples
- `data-generation.test.ts` - Faker.js integration and test data creation
- `filtering-pagination.test.ts` - Query parameters and pagination testing
- `full-lifecycle.test.ts` - Complete user journey scenarios
- `mocking-advanced.test.ts` - Complex network interception patterns
- `relational-data.test.ts` - Testing related API resources
- `showcase.test.ts` - Comprehensive feature demonstration
- `user-lifecycle.test.ts` - In-memory Express app testing and complete user lifecycle validation

## 🔧 Configuration

The `usagi.config.ts` file demonstrates global configuration setup. Usagi leverages Vitest's native environment variables to seamlessly inject your Base URL:

```typescript
import { defineConfig } from 'usagi-test/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['test/**/*.test.ts', 'src/**/*.test.ts'],
    // Let Vitest natively inject the environment variable
    env: {
      USAGI_BASE_URL: '[https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)',
    }
  }
});
```

## 📊 Test Reports

Usagi generates detailed test reports that can be used for CI/CD integration:

- JSON reports for programmatic processing
- JUnit XML for CI platforms
- HTML reports for human-readable dashboards

## 🎯 Best Practices Covered

- **Test Organization**: Logical grouping and naming conventions
- **Assertion Patterns**: Effective use of expect statements
- **Mock Management**: Proper setup and teardown of network mocks
- **Data Isolation**: Ensuring tests don't interfere with each other
- **Error Handling**: Testing failure scenarios and edge cases

## 📖 Learn More

For detailed documentation and API reference, visit the official [Usagi Test Repository](https://github.com/raymondcleung/usagi-test).

---

Built with ❤️ using the Usagi Test framework.
