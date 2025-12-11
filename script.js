// Load JSON files
let classesData = [];
let daysData = {};

async function loadData() {
    const classResponse = await fetch("JesusSchedule.JSON");
    classesData = await classResponse.json();

    const daysResponse = await fetch("rotation.json");
    daysData = await daysResponse.json();
}

loadData().then(() => {
    console.log("Data loaded.");
});

// Handle day selection
document.getElementById("daySelector").addEventListener("change", function () {
    const selectedDay = this.value;
    showSchedule(selectedDay);
});

// Build schedule for selected day
function showSchedule(day) {
    const scheduleDiv = document.getElementById("schedule");
    scheduleDiv.innerHTML = ""; // clear old schedule

    if (!day) {
        scheduleDiv.innerHTML = "<p>Please select a day.</p>";
        return;
    }

    const periods = daysData[day];
    let html = `<h2>${day} Day Schedule</h2>`;

    periods.forEach(period => {
        const classInfo = classesData.find(c => c.period == period);

        if (classInfo) {
            html += `
                <div class="classCard">
                    <h3>Period ${classInfo.period}: ${classInfo.className}</h3>
                    <p><strong>Teacher:</strong> ${classInfo.teacherName}</p>
                    <p><strong>Room:</strong> ${classInfo.roomNumber}</p>
                    <p><strong>Subject:</strong> ${classInfo.subject}</p>
                </div>
            `;
        }
    });

    scheduleDiv.innerHTML = html;
}
