// Smoothly scroll to the Discover section
function scrollToDiscover() {
    document.getElementById("discover").scrollIntoView({
        behavior: "smooth"
    });
}


// LIKE PROFILE
function likeProfile(button) {

    const card = button.closest(".profile-card");
    const name = card.querySelector("h3").textContent;

    button.innerHTML = "💖";
    button.style.transform = "scale(1.2)";

    const matchMessage = document.getElementById("matchMessage");

    matchMessage.innerHTML = `
        <h3>❤️ You liked ${name}</h3>
        <p>
            Great choice! If ${name} likes you back,
            you'll have a new match.
        </p>
    `;

    setTimeout(() => {
        button.style.transform = "scale(1)";
    }, 300);
}


// PASS PROFILE
function passProfile(button) {

    const card = button.closest(".profile-card");

    card.style.opacity = "0";
    card.style.transform = "translateX(-100px)";

    setTimeout(() => {
        card.style.display = "none";
    }, 400);
}


// FIND USER LOCATION
function findMyLocation() {

    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const map = document.getElementById("googleMap");

            map.src =
                `https://www.google.com/maps?q=${latitude},${longitude}&z=14&output=embed`;
        },

        function(error) {

            if (error.code === error.PERMISSION_DENIED) {
                alert(
                    "Location access was denied. Please allow location access in your browser settings."
                );
            } else {
                alert(
                    "Unable to determine your location."
                );
            }
        }
    );
}


// SIMPLE MOBILE MENU
const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector(".header nav");

menuButton.addEventListener("click", function() {

    if (navigation.style.display === "flex") {
        navigation.style.display = "none";
    } else {
        navigation.style.display = "flex";
        navigation.style.flexDirection = "column";
        navigation.style.position = "absolute";
        navigation.style.top = "75px";
        navigation.style.right = "20px";
        navigation.style.background = "white";
        navigation.style.padding = "20px";
        navigation.style.borderRadius = "12px";
        navigation.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.1)";
    }

});