const featuredContainer = document.getElementById("featured-pets");
const container = document.getElementById("pets");

fetch("../data/processed/current_predictions.json")
    .then(response => response.json())
    .then(pets => pets.sort((a, b) => new Date(a.intake_date_and_time) - new Date(b.intake_date_and_time))
        .forEach(pet => {
            const featured = pet.pred_stay_days >= 29;
            const highlighted = pet.pred_stay_days >= 15;
            const cardHTML= `
            <a href="https://${pet.info_link}" target="_blank" class="card-link">
                <div class="pet-card ${featured ? 'featured' : highlighted ? 'highlighted' : ''}">
                    <img src="https://${pet.url}">
                    <p>${pet.petname}</p>
                    <p>Age: ${pet.age_days < 365
                        ? `${Math.floor(pet.age_days / 30)} ${Math.floor(pet.age_days / 30) === 1 ? "month" : "months"}`
                        : `${Math.floor(pet.age_days / 365)} ${Math.floor(pet.age_days / 365) === 1 ? "year" : "years"}`
                    } </p>
                </div>
            </a>
            `
            if(featured) {
                featuredContainer.innerHTML += cardHTML;
            } else {
                container.innerHTML += cardHTML;
            }

    }));