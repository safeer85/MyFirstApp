// Replace these functions with calls to your authentication provider or API.
// This temporary adapter only returns a local user and does not verify credentials.
export async function signIn({ email }) {
  return { email };
}

export async function signUp({ name, email }) {
  return { name, email };
}
