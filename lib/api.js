const BASE_URL = "http://localhost:5000";

// Standard Mock Data for development
const mockData = {
  "/users": [
    { id: "1", name: "Sarah Jenkins", phone: "+1 (555) 012-3456" },
    { id: "2", name: "Michael Chen", phone: "+1 (555) 987-6543" },
    { id: "3", name: "Amara Okafor", phone: "+1 (555) 444-5566" },
    { id: "4", name: "David Miller", phone: "+1 (555) 222-3333" },
  ],
  "/transactions": [
    { id: "TX99", name: "Payment Received", amount: "$500.00", date: "2026-03-28" }
  ]
};

/**
 * Standard Fetcher with Mock Fallback
 */
export async function fetchData(endpoint) {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      cache: "no-store",
      // Add a short timeout so it doesn't hang if the server is down
      signal: AbortSignal.timeout(3000)
    });

    if (!res.ok) throw new Error("Server error");

    return await res.json();
  } catch (error) {
    console.warn(`⚠️ Backend offline at ${endpoint}. Using mock data instead.`);

    // Artificial delay to simulate real loading feel even with mock data
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Return mock data if it exists for this endpoint, otherwise null
    return mockData[endpoint] || null;
  }
}