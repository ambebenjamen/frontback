export const api = async (path, method = "GET", data = null, token = null) => {
  try {
    const BASE_URL = "http://localhost:5000";

    const options = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (token) {
      options.headers["Authorization"] = `Bearer ${token}`;
    }

    if ((method === "POST" || method === "PUT") && data) {
      options.body = JSON.stringify(data);
    }

    const request = await fetch(`${BASE_URL}${path}`, options);
    return await request.json();
  } catch (error) {
    return {
      error: true,
      status_code: 500,
      message: "Network error. Please try again later.",
    };
  }
};
