// Sends the Contact form to the contact endpoint (public/contact.php on IONOS).
// The endpoint is passed in so this file stays free of import.meta.

// VITE_CONTACT_API_URL left out        -> "/contact.php" on the same site.
// VITE_CONTACT_API_URL set to a value  -> that address.
// VITE_CONTACT_API_URL set to nothing  -> the form is switched off ("not connected").
export const DEFAULT_CONTACT_ENDPOINT = "/contact.php";

export function resolveContactEndpoint(envValue) {
  if (envValue === undefined || envValue === null) return DEFAULT_CONTACT_ENDPOINT;
  return String(envValue).trim();
}

export async function sendContactForm(endpoint, formData) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  if (!response.ok) {
    const error = new Error(`Contact form failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response;
}

// Text for the pop-up when sending fails.
export function contactErrorMessage(error) {
  if (error && error.status === 429) {
    return "You have sent several messages recently. Please try again in an hour.";
  }
  if (error && error.status === 422) {
    return "Please check your name, email and message, then try again.";
  }
  return "Failed to send message. Please try again.";
}
