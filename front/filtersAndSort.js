let currentFilter = 'all';

function compareDoctorsByRatings(firstDoctor, secondDoctor) {
    const firstAverageRating = firstDoctor.reviews?.averageRating ?? 0;
    const secondAverageRating = secondDoctor.reviews?.averageRating ?? 0;

    if (secondAverageRating !== firstAverageRating) {
        return secondAverageRating - firstAverageRating;
    }

    const firstTotalRatings = firstDoctor.reviews?.totalRatings ?? 0;
    const secondTotalRatings = secondDoctor.reviews?.totalRatings ?? 0;

    if (secondTotalRatings !== firstTotalRatings) {
        return secondTotalRatings - firstTotalRatings;
    }

    return firstDoctor.promotionLevel - secondDoctor.promotionLevel;
}

function applyFiltersAndDisplay() {
    let filteredDoctors = [...doctors];

    if (currentFilter === 'active') {
        filteredDoctors = filteredDoctors.filter(doctor => doctor.isActive === true);
    } else if (currentFilter === 'promotion') {
        filteredDoctors = filteredDoctors.filter(doctor => doctor.promotionLevel <= 5);
    }

    const sorted = filteredDoctors.sort(compareDoctorsByRatings);
    displayDoctorList(sorted);
}

function activateFilterButtons() {
    const activeButton = document.getElementById('btn-active');
    const promotionButton = document.getElementById('btn-promotion');

    activeButton.addEventListener('click', () => {
        if (currentFilter === 'active') {
            currentFilter = 'all';
            activeButton.classList.remove('active-filter');
        } else {
            currentFilter = 'active';
            activeButton.classList.add('active-filter');
            promotionButton.classList.remove('active-filter');
        }
        applyFiltersAndDisplay();
    });

    promotionButton.addEventListener('click', () => {
        if (currentFilter === 'promotion') {
            currentFilter = 'all';
            promotionButton.classList.remove('active-filter');
        } else {
            currentFilter = 'promotion';
            promotionButton.classList.add('active-filter');
            activeButton.classList.remove('active-filter');
        }
        applyFiltersAndDisplay();
    });
}

function formatPhoneNumber(phoneNumber) {
    if (!phoneNumber) return '';
    if (phoneNumber.includes('-')) return phoneNumber;

    const digits = phoneNumber.replace(/\D/g, '');

    if (digits.length === 9) {
        return digits.slice(0, 2) + '-' + digits.slice(2);
    }
    if (digits.length === 10) {
        return digits.slice(0, 3) + '-' + digits.slice(3);
    }

    return phoneNumber;
}
