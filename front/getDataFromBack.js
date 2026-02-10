let doctors = [];
let languages = [];
let articles = [];
let activeDoctors = [];
let promotionDoctors = [];
let currentDoctorId = null;

async function loadPageData() {
    try {
        const [doctorsDatabse, languageDatabse, articlesDatabse] = await Promise.all([
            fetch('/api/doctors'),
            fetch('/api/language'),
            fetch('/api/articles'),
        ]);

        doctors = await doctorsDatabse.json();
        languages = await languageDatabse.json();
        articles = await articlesDatabse.json();

        const sorted = [...doctors].sort(compareDoctorsByRatings);
        displayDoctorList(sorted);
        activateFilterButtons();
        activateContactForm();
    } catch (err) {
        console.error(err);
    }
}

