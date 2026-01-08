// components/usePageLogic.ts
export const handleLogin = async (values: { email: string; password: string }) => {
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    });

    const data = await response.json();
    if (response.ok) {
      return { token: data.token };
    } else {
      return { error: true, message: data.message || 'Login failed. Please try again.' };
    }
  } catch (error) {
    console.error('Login error:', error);
    return { error: true, message: 'Login failed. Please check your credentials.' };
  }
};