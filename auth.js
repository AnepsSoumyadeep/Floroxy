var isLoggedIn = localStorage.getItem('isLoggedIn');
var isSameSession = sessionStorage.getItem('isSameSession');
if(isSameSession === 'true'){
    localStorage.setItem('isLoggedIn', 'true');
}
else{
    localStorage.setItem('isLoggedIn', 'false');
}

function checkAndProceed() {
    
    const orderButton = document.getElementById("order-button");

    if (isLoggedIn === 'false') {

        openLoginOverlay();
    }

    else {
        window.location.href = 'Payment.html';
    }
}

function closeLoginOverlay() {

    const loginOverlay = document.getElementById("login-overlay");
    loginOverlay.style.display = "none";
}

function openLoginOverlay() {
    console.log("opening overlay");
    const loginOverlay = document.getElementById("login-overlay");
    loginOverlay.style.display = "grid";
}

function login() {
    var userId = document.getElementById('user-id').value;
    var password = document.getElementById('user-password').value;

    if (userId === 'Abhra' && password === '2023') {
        localStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('isSameSession', 'true');
        closeLoginOverlay();
        reloadPage();

    } else {
        document.getElementById('login-alert').style.display = 'block';
    }
}

function reloadPage() {
    location.reload();
}