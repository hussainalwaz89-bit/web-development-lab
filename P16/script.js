
// Format a name
function formatName(name) {
    return name.trim().toLowerCase()
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// Create a URL-friendly slug
function createSlug(text) {
    return text.trim().toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/[\s-]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

// Truncate long text
function truncateText(text, limit = 10) {
    return text.length > limit
        ? `${text.slice(0, limit)}...`
        : text;
}

// Mask an email address
function maskEmail(email) {
    const parts = email.trim().split("@");

    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        return "Invalid email";
    }

    const [username, domain] = parts;
    const visible = Math.min(2, username.length - 1);
    const masked = "*".repeat(username.length - visible);

    return `${username.slice(0, visible)}${masked}@${domain}`;
}

// Display results
function showName() {
    const value = document.getElementById("name").value;
    document.getElementById("nameResult").textContent =
        formatName(value);
}

function showSlug() {
    const value = document.getElementById("slug").value;
    document.getElementById("slugResult").textContent =
        createSlug(value);
}

function showTruncate() {
    const value = document.getElementById("text").value;
    document.getElementById("textResult").textContent =
        truncateText(value);
}

function showEmail() {
    const value = document.getElementById("email").value;
    document.getElementById("emailResult").textContent =
        maskEmail(value);
}
