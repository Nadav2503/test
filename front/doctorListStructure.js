function displayDoctorList(list) {
    const doctorsContainer = document.getElementById('doctors');
    doctorsContainer.innerHTML = '';

    list.forEach(doctor => {
        const doctorPersonalDetailsRow = document.createElement('div');
        doctorPersonalDetailsRow.className = 'doctor-row';

        const buttonsLeftColumn = document.createElement('div');
        buttonsLeftColumn.className = 'doctor-left';

        const phoneButton = document.createElement('button');
        phoneButton.className = 'btn btn-phone';
        const phoneNumber =
            doctor.phones && doctor.phones.length > 0
                ? formatPhoneNumber(doctor.phones[0].number)
                : 'אין טלפון';
        phoneButton.textContent = phoneNumber;

        const contactButton = document.createElement('button');
        contactButton.className = 'btn btn-contact';
        contactButton.textContent = 'צור קשר';
        contactButton.addEventListener('click', () => {
            currentDoctorId = doctor.id;
            openContactForm();
        });
        buttonsLeftColumn.appendChild(phoneButton);
        buttonsLeftColumn.appendChild(contactButton);

        const infoMiddleColumn = document.createElement('div');
        infoMiddleColumn.className = 'doctor-middle';

        const languagesList = (doctor.languageIds || [])
            .map(id => languages.language[id])
            .filter(Boolean)
            .join(', ');

        const languagesDescription = document.createElement('div');
        languagesDescription.className = 'doctor-languages';
        languagesDescription.textContent = languagesList
            ? `נותן שירות בשפות: ${languagesList}`
            : '';

        const hasArticle = doctorHasArticle(doctor.id);
        const articleDescription = document.createElement('div');
        articleDescription.className = 'doctor-articles';
        articleDescription.textContent = `לרופא יש כתבה משויכת: ${hasArticle ? 'כן' : 'לא'}`;

        infoMiddleColumn.appendChild(languagesDescription);
        infoMiddleColumn.appendChild(articleDescription);

        const nameAndRatingRightColumn = document.createElement('div');
        nameAndRatingRightColumn.className = 'doctor-right';

        const doctorName = document.createElement('div');
        doctorName.className = 'doctor-name';
        doctorName.textContent = doctor.fullName;

        const ratingDetails = document.createElement('div');
        ratingDetails.className = 'doctor-rating';

        const rating = doctor.reviews?.averageRating ?? 0;

        const ratingImage = document.createElement('img');
        ratingImage.className = 'rating-image';
        ratingImage.alt = `${rating.toFixed(1)} מתוך 5`;
        ratingImage.src = rating > 0
            ? 'stars_fill.png'
            : 'stars_stroke.png';

        const ratingValue = document.createElement('span');
        ratingValue.className = 'rating-value';
        ratingValue.textContent = `(${rating.toFixed(1)})`;

        ratingDetails.appendChild(ratingImage);
        ratingDetails.appendChild(ratingValue);

        nameAndRatingRightColumn.appendChild(doctorName);
        nameAndRatingRightColumn.appendChild(ratingDetails);

        doctorPersonalDetailsRow.appendChild(buttonsLeftColumn);
        doctorPersonalDetailsRow.appendChild(infoMiddleColumn);
        doctorPersonalDetailsRow.appendChild(nameAndRatingRightColumn);

        doctorsContainer.appendChild(doctorPersonalDetailsRow);
    });
}

function doctorHasArticle(doctorId) {
    const article = articles.find(article =>
        (article.sponsorships || []).some(
            sponsorship => sponsorship.sponsorshipId === doctorId
        )
    );
    return article !== undefined;
}

