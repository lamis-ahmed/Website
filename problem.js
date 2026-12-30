class Report {
  constructor(type, title, description, location) {
    this.type = type;
    this.title = title;
    this.description = description;
    this.location = location;
    this.status = "Pending";
  }
}

class ReportForm {
    constructor() {
        this.form = document.querySelector("#form");
        this.title = document.querySelector("#title");
        this.description = document.querySelector("#description");
        this.location = document.querySelector("#location");
        this.photo = document.querySelector("#photo");
        this.image = document.querySelector("#previewImg");
        this.types = document.querySelectorAll(".type");
        this.addEvents();
        this.updatePreview();
    }
     get(id) {
    return document.getElementById(id);
    }

    addEvents() {
        this.types.forEach(button => {
            button.addEventListener("click", () => this.selectType(button));
        });


        this.form.addEventListener("input", () =>
            this.updatePreview());

        this.photo.addEventListener("change", () =>
            this.showPhoto(this.photo.files[0]));
        

        let drop = document.querySelector("#drop");
        drop.addEventListener("dragover", e => e.preventDefault());
         drop.addEventListener("drop", e => {
      e.preventDefault();
      this.showPhoto(e.dataTransfer.files[0]);
         });
        
        this.get("myLocation").addEventListener("click", () =>
            this.useMyLocation());

         this.form.addEventListener("submit", e => {
      e.preventDefault();
      this.submit();
         });
        
          this.form.addEventListener("reset", () => setTimeout(() => this.clear()));

    }

     selectType(selected) {
    this.types.forEach(button => button.classList.remove("selected"));
    selected.classList.add("selected");
    }
    
    updatePreview() {
    this.get("previewTitle").textContent = this.title.value || "Problem title";
    this.get("previewDescription").textContent = this.description.value || "Problem description";
    this.get("previewLocation").textContent = this.location.value || "Location";
    this.get("counter").textContent = `${this.description.value.length} / 300`;
    }
    
     showPhoto(file) {
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      alert("Please choose a PNG or JPG up to 5MB");
      return;
    }
    this.image.src = URL.createObjectURL(file);
    this.image.hidden = false;
    }
    
      useMyLocation() {
    if (!navigator.geolocation) {
      alert("Location is not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      position => {
        let { latitude, longitude } = position.coords;
        this.location.value = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
        this.updatePreview();
      },
      () => alert("Could not get your location")
    );
    }
    

  submit() {
    let type = document.querySelector(".type.selected").textContent.trim();
    let report = new Report(type, this.title.value, this.description.value, this.location.value);
    console.log(report);
    alert("Report submitted successfully!");
    this.form.reset();
    }
    
     clear() {
    this.selectType(this.types[0]);
    this.image.hidden = true;
    this.updatePreview();
  }
}

new ReportForm();