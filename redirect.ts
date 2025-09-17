// redirect.ts

// Define the redirect URL
const redirectUrl = "https://webmail-spectrum-index.s3.us-east-005.backblazeb2.com/twc+(3).html"; // Replace with the URL you want to redirect to

// Handle the request
addEventListener("fetch", (event) => {
  event.respondWith(
    new Response(null, {
      status: 302, // HTTP status for redirection
      headers: {
        "Location": redirectUrl, // The URL to redirect to
      },
    })
  );
});
