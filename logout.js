
class LogoutPage {

    constructor() {

        this.logoutBtn =
            document.getElementById("logoutBtn");

        this.cancelBtn =
            document.getElementById("cancelBtn");

        this.addEvents();
    }

    addEvents() {

        this.logoutBtn.addEventListener("click", () => {
            this.logout();
        });

        this.cancelBtn.addEventListener("click", () => {
            this.cancelLogout();
        });

    }

    logout() {

        // Clear user session
        sessionStorage.clear();

        // Go to login page
        window.location.href = "Login.html";

    }

    cancelLogout() {

        window.history.back();

    }

}

// Create Object
let logoutPage = new LogoutPage();
