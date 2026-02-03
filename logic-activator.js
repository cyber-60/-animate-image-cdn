(function() {
    window.__APP_UNLOCKED = false; // Initialize to false

    // Ensure __SECURE_DATA exists and has a validDomains array
    if (window.__SECURE_DATA && Array.isArray(window.__SECURE_DATA.validDomains)) {
        if (window.__SECURE_DATA.validDomains.includes(window.location.hostname)) {
            window.__APP_UNLOCKED = true;
            console.log("System Active: Application unlocked for " + window.location.hostname);
        } else {
            console.warn("System Deactivated: Invalid domain - " + window.location.hostname);
            // Optional: Rick Roll or other deterrent
            // console.log("Redirecting to Rick Roll...");
            // window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
        }
    } else {
        console.error("System Error: Secure data not found or validDomains is not an array in config-data.js.");
    }
})();