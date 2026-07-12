const { validateName, validateEmail, validatePassword } = require("./validators.js");

let passed = 0;
let failed = 0;

function assert(description, actual, expected) {
  const ok = actual === expected;
  if (ok) {
    console.log(`PASS  ${description}`);
    passed += 1;
  } else {
    console.error(`FAIL  ${description}`);
    console.error(`      expected: ${JSON.stringify(expected)}`);
    console.error(`      received: ${JSON.stringify(actual)}`);
    failed += 1;
  }
}

console.log("Running validation tests...\n");

// --- Name ---
assert("name: valid input", validateName("Jane Doe"), "");
assert("name: empty string", validateName(""), "Name cannot be empty.");
assert("name: spaces only", validateName("   "), "Name cannot be empty.");
assert("name: tabs and spaces", validateName("\t  \n"), "Name cannot be empty.");
assert("name: trimmed valid", validateName("  Ada  "), "");

// --- Email ---
assert("email: valid address", validateEmail("user@example.com"), "");
assert("email: valid with subdomain", validateEmail("user@mail.example.co.uk"), "");
assert("email: empty string", validateEmail(""), "Email cannot be empty.");
assert("email: spaces only", validateEmail("   "), "Email cannot be empty.");
assert("email: missing @", validateEmail("userexample.com"), "Enter a valid email address.");
assert("email: missing domain", validateEmail("user@"), "Enter a valid email address.");
assert("email: missing local part", validateEmail("@example.com"), "Enter a valid email address.");
assert("email: spaces inside", validateEmail("user @example.com"), "Enter a valid email address.");
assert("email: trimmed valid", validateEmail("  user@example.com  "), "");

// --- Password ---
assert("password: valid", validatePassword("secure1!"), "");
assert("password: exactly 8 with number", validatePassword("abcdefg1"), "");
assert("password: empty string", validatePassword(""), "Password cannot be empty.");
assert("password: spaces only", validatePassword("        "), "Password cannot be empty.");
assert("password: too short", validatePassword("abc1"), "Password must be at least 8 characters long.");
assert("password: 7 chars with number", validatePassword("abcdef1"), "Password must be at least 8 characters long.");
assert("password: no number", validatePassword("abcdefgh"), "Password must contain at least one number.");
assert("password: only spaces padded valid length", validatePassword("abcdefg "), "Password must contain at least one number.");

console.log(`\nResults: ${passed} passed, ${failed} failed`);

if (failed > 0) {
  process.exit(1);
}
