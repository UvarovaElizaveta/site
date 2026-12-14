const directionFilter =
    document.getElementById("direction-filter");

const levelFilter =
    document.getElementById("level-filter");

const lessonCards =
    document.querySelectorAll(".schedule-page-card");

function filterLessons() {

    const selectedDirection = directionFilter.value;
    const selectedLevel = levelFilter.value;

    lessonCards.forEach(function(card) {

        const direction = card.dataset.direction;
        const level = card.dataset.level;


        const directionMatch =
            selectedDirection === "all" ||
            direction === selectedDirection;

        const levelMatch =
            selectedLevel === "all" ||
            level === selectedLevel;

        if (directionMatch && levelMatch) {

            card.style.display = "grid";

        } else {

            card.style.display = "none";

        }

    });

}

directionFilter.addEventListener("change", filterLessons);

levelFilter.addEventListener("change", filterLessons);
