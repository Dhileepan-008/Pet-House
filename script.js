// Get HTML elements
const typeFilter = document.getElementById("typeFilter");
const ageFilter = document.getElementById("ageFilter");
const petCards = document.querySelectorAll(".pet-card");

// Filter pets
function filterPets() {

    let type = typeFilter.value;
    let age = ageFilter.value;
    let count = 0;

    petCards.forEach(function(card) {

        let petType = card.dataset.type;
        let petAge = Number(card.dataset.age);

        let typeMatch =
            type === "all" || petType === type;

        let ageMatch =
            age === "all" ||
            (age === "young" && petAge < 2) ||
            (age === "adult" && petAge >= 2);

        if (typeMatch && ageMatch) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("emptyMessage").hidden = count !== 0;
}

// Filter when dropdown changes
typeFilter.addEventListener("change", filterPets);
ageFilter.addEventListener("change", filterPets);

// Clear filters
document.getElementById("clearFilters").addEventListener("click", function() {

    typeFilter.value = "all";
    ageFilter.value = "all";

    filterPets();
});

// Select pet when Adopt button is clicked
document.querySelectorAll(".adopt-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        document.getElementById("chosenPet").value =
            button.dataset.pet;

        document.getElementById("adopt").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Adoption form validation
const form = document.getElementById("adoptionForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let pet = document.getElementById("chosenPet").value;
    let reason = document.getElementById("reason").value.trim();

    if (name === "" || email === "" || pet === "" || reason === "") {

        document.getElementById("message").innerHTML =
            "Please fill all the fields.";

    } else {

        document.getElementById("message").innerHTML =
            "Thank you " + name +
            "! Your application for " + pet +
            " has been submitted successfully.";

        form.reset();
    }
});
