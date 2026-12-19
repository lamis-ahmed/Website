class signUp {
    constructor() {

        //select element 
        this.form = document.querySelector("#signform");
        this.name = document.querySelector("#input_name");
        this.nameError = document.querySelector("#nameError");
        this.email = document.querySelector("#input_email");
        this.emailError = document.querySelector("#emailError");
        this.password = document.querySelector("#input_password");
        this.passwordError = document.querySelector("#passwordError");
        this.nationalId = document.querySelector("#input_id");
        this.idError = document.querySelector("#idError");

        //event the submit 
        this.form.addEventListener("submit", (e) => {
            e.preventDefault(); // 
            this.handleSubmit();
        });
    
    } //close constructor
    validateName() {
        if (this.name.value.trim() === "") {
            this.nameError.innerHTML = "Name is Required";
            return false;
            //بقوله هنا لو هو فاضي ابعت في ال ايرور ماسدج انه مطلوب الاسم 
        }
        if (this.name.value.trim().length < 10) {
            this.nameError.innerHTML = "Name must be at least 10 characters";
            return false;
            //هنا بقوله لو الاسم اقل من ال 10 ميقبلش بيه 
        }
        this.nameError.innerHTML = "";
        return true;
    }//close validate name 
    validateEmail() {
        let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.email.value.trim() === "") {
            this.emailError.innerHTML = "Email is required";
            return false;
        }
        if (!emailpattern.test(this.email.value.trim())) {
            this.emailError.innerHTML = "Enter a valid email";
            return false;
        }
        this.emailError.innerHTML = ""
        return true;
    }//close validate email
    validatePassword() {
        if (this.password.value.trim() === "") {
            this.passwordError.innerHTML = "password is required";
        }
        if (this.password.value.length < 8) {
            this.passwordError.innerHTML = "Password must be at least 8 characters";
            return false;
        }
        this.passwordError.innerHTML = ""
        return true;
    }//close validate password
    validateId() {
        if (this.nationalId.value.trim() === "") {
            this.idError.innerHTML = "national id is required";
            return false;
        }
        if (this.nationalId.value.length < 10) {
            this.idError.innerHTML = "national id  must be at least 10 characters";
            return false;
        }
        this.idError.innerHTML = ""
        return true;
    }//close validate id
    validateForm() {
        let nameValid = this.validateName();
        let emailValid = this.validateEmail();
        let passwordValid = this.validatePassword();
        let idValid = this.validateId();
        return nameValid && emailValid && passwordValid && idValid;
    }
    handleSubmit() {
        if (
            this.name.value.trim() === "" ||
            this.email.value.trim() === "" ||
            this.password.value.trim() === "" ||
            this.nationalId.value.trim() === ""
        ) {
            this.validateForm(); // يعرض رسايل الأخطاء 
            alert("Please fill in all the fields!");
            return;
        }
        if (!this.validateForm()) {
            alert("Please correct the errors in the form!");
            return;
        }

        // كله تمام
        alert("Your account has been created successfully!");
        window.location.href = "Login.html ";//معناه بقوله بعد ال submit اتنقل لصفحة ال login
    
    }
}
new signUp();