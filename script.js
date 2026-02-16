document.addEventListener('DOMContentLoaded', () => {
    // Handle image upload
    const eventImage = document.getElementById('eventImage');
    const editBtn = document.querySelector('.edit-btn');

    editBtn.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    eventImage.src = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        };

        input.click();
    });

    // Handle event title
    const eventTitle = document.querySelector('.event-title');
    eventTitle.addEventListener('focus', () => {
        if (eventTitle.value === 'Untitled Event') {
            eventTitle.value = '';
        }
    });

    eventTitle.addEventListener('blur', () => {
        if (eventTitle.value.trim() === '') {
            eventTitle.value = 'Untitled Event';
        }
    });

    // Handle RSVP buttons
    const rsvpButtons = document.querySelectorAll('.rsvp-btn');
    rsvpButtons.forEach(button => {
        button.addEventListener('click', () => {
            rsvpButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
}); 