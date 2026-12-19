class login{
    constructor() {
        this. form = document.querySelector("#formlog");
        this. name = document.querySelector("#namelog");
        this. nameError = document.querySelector("#nameError");
        this. email = document.querySelector("#emaillog");
        this. emailError = document.querySelector("#emailError");
        this. password = document.querySelector("#passwordlog");
        this. passwordError = document.querySelector("#passwordError");
        
        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            this.handleSubmit();
        })
    }//close constractor
    validateName() {
        if (this.name.value.trim() === "") {
            this.nameError.innerHTML = "name is required";
            return false;
        }
        if (this.name.value.length < 10) {
            this.nameError.innerHTML = "Name must be at least 10 characters";
            return false;
        }
        this.nameError.innerHTML = ""
        return true;
    }
    validateEmail() {
         let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.email.value.trim() === "") {
            this.emailError.innerHtml = "Email is required";
            return false;
        }
        if (!emailpattern.test(this.email.value.trim())) {
            this.emailError.innerHTML = "Enter a valid email";
            return false;
        }
        this.emailError.innerHTML = ""
        return true;
    }
    validatePassword() {
        if (this.password.value.trim() ==="") {
            this.passwordError.innerHTML = "password is required";
            return false;
        }
        if (this.password.value.length < 8) {
            this.passwordError.innerHTML = "Password must be at least 8 characters";
            return false;
        }
        this.passwordError.innerHTML = ""
        return true;
    }
    validateForm() {
        let nameValid = this.validateName();
        let emailValid = this.validateEmail();
        let passwordValid = this.validatePassword();
        return nameValid && emailValid && passwordValid;
    }
    handleSubmit() {
        if (
            this.name.value.trim() === "" ||
            this.email.value.trim() === "" ||
            this.password.value.trim()===""
        ) {
            alert("Please fill in all the fields!");
            return;
        }
        if (!this.validateForm()) {
            alert("Please correct the errors in the form!");
            return;
        }
        alert("Your account has been created successfully!");
    }//close handle submit
}
new login();