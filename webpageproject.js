var visitorName = prompt("What is your name?") || "friend";
visitorName = visitorName.trim() || "friend";
alert("Hello, " + visitorName + "! Welcome to our website.");

var favoriteHobby = prompt("What is your favorite hobby?") || "gaming";
favoriteHobby = favoriteHobby.trim() || "gaming";
alert("That's great! " + favoriteHobby + " sounds like a fun hobby.");

function addPersonalizedContent() {
    var welcomeHeading = document.createElement("h2");
    welcomeHeading.textContent = "Welcome, " + visitorName + "!";
    welcomeHeading.style.color = "#5eead4";
    document.body.appendChild(welcomeHeading);

    var hobbyMessage = document.createElement("p");
    hobbyMessage.textContent = "You told us your favorite hobby is " + favoriteHobby + ".";
    hobbyMessage.style.color = "#dbeafe";
    document.body.appendChild(hobbyMessage);
}

function addPageInteractions() {
    var interactionMessage = document.createElement("p");
    interactionMessage.textContent = "Click this message or press T to see a fun fact.";
    interactionMessage.style.color = "#dbeafe";
    interactionMessage.style.cursor = "pointer";
    document.body.appendChild(interactionMessage);
    interactionMessage.onclick = function () {
        this.textContent = "Gaming and basketball both build problem-solving skills!";
    };

    var keyboardHint = document.createElement("small");
    keyboardHint.textContent = "Click the message or press T for a fun fact.";
    keyboardHint.style.color = "#dbeafe";
    document.body.appendChild(keyboardHint);

    var interactionTip = document.createElement("p");
    interactionTip.textContent = "The page colors stay the same when you use these interactions.";
    interactionTip.style.color = "#dbeafe";
    document.body.appendChild(interactionTip);

    document.addEventListener("keydown", function (event) {
        if (event.key.toLowerCase() === "t") {
            interactionMessage.click();
        }
    });
}

document.body.style.maxWidth = "1100px";
document.body.style.padding = "54px clamp(20px, 5vw, 64px) 70px";
document.body.style.borderTop = "10px solid #f4d35e";
document.body.style.background = "linear-gradient(135deg, #10243a, #174b65)";
document.body.style.color = "#f5f7fa";
document.body.style.fontFamily = "Arial, sans-serif";
document.querySelector("h1").style.cssText = "color: #f4d35e; font-size: clamp(2.8rem, 8vw, 5.5rem); text-shadow: 3px 4px 0 #087e8b;";
document.querySelectorAll("h2, h3").forEach(function (heading) {
    heading.style.color = "#5eead4";
});
document.querySelectorAll("nav, ul").forEach(function (panel) {
    panel.style.background = "rgba(255, 255, 255, 0.12)";
    panel.style.borderRadius = "18px";
    panel.style.boxShadow = "0 16px 36px rgba(0, 0, 0, 0.28)";
});
document.querySelectorAll("nav a").forEach(function (link) {
    link.style.color = "#f4d35e";
});
document.querySelectorAll("p, li").forEach(function (element) {
    element.style.color = "#dbeafe";
});
document.querySelectorAll("img").forEach(function (image) {
    image.style.border = "5px solid #5eead4";
    image.style.borderRadius = "24px";
    image.style.boxShadow = "0 18px 36px rgba(0, 0, 0, 0.35)";
});

addPersonalizedContent();
addPageInteractions();