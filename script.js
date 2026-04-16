async function compare() {
    try {
        // Get input values
        let nums = document.getElementById("numbers").value
            .split(',')
            .map(n => parseInt(n.trim()))
            .filter(n => !isNaN(n));

        // Debug (optional)
        console.log("Sending:", nums);

        // Send request to Flask backend
        let response = await fetch("http://127.0.0.1:5000/compare", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ numbers: nums })
        });

        // Convert response to JSON
        let data = await response.json();

        console.log("Received:", data);

        // Find faster algorithm
        let faster = data.bubble_time < data.merge_time ? "Bubble" : "Merge";

        // Show result
        document.getElementById("result").innerText =
            "Bubble: " + data.bubble_time.toFixed(6) + " s\n" +
            "Merge: " + data.merge_time.toFixed(6) + " s\n" +
            "Faster: " + faster;

    } catch (error) {
        console.error(error);
        document.getElementById("result").innerText = "❌ Error connecting to backend";
    }
}


// Generate random numbers
function generate() {
    let arr = [];

    for (let i = 0; i < 500; i++) {
        arr.push(Math.floor(Math.random() * 1000));
    }

    document.getElementById("numbers").value = arr.join(',');
}