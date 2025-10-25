// Wait for the page to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
    
    const poemForm = document.getElementById("poem-form");
    const submitBtn = document.getElementById("submit-btn");
    const poemResult = document.getElementById("poem-result");

    // This is the URL of your backend.
    // We set this up in Step 2.
    const BACKEND_URL = "http://localhost:8000/generate-poem";

    poemForm.addEventListener("submit", async (event) => {
        // Stop the form from reloading the page
        event.preventDefault(); 

        // 1. Get data from the form
        const name = document.getElementById("name").value;
        const topic = document.getElementById("topic").value;

        // 2. Set loading state
        submitBtn.disabled = true;
        poemResult.textContent = "Writing your poem... ✍️";

        try {
            // 3. Send data to the backend API
            const response = await fetch(BACKEND_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: name,
                    topic: topic,
                }),
            });

            if (!response.ok) {
                throw new Error("Something went wrong with the API call.");
            }

            // 4. Get the JSON response and display it
            const data = await response.json();
            poemResult.textContent = data.poem;

        } catch (error) {
            console.error("Error:", error);
            poemResult.textContent = "An error occurred. Please try again.";
        } finally {
            // 5. Re-enable the button
            submitBtn.disabled = false;
        }
    });
});