const { greet } = require('./index');

// Simple test
const result = greet('World');
if (result !== 'Hello, World!') {
    console.error('Test failed:', result);
    process.exit(1);
}
console.log('Test passed:', result);
