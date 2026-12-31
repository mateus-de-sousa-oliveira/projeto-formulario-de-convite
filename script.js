const eventForm = document.querySelector("#event-form");
const requiredControls = document.querySelectorAll(
    '#event-form [required], [form="event-form"][required]'
);
const coverPhotoInput = document.querySelector("#cover-photo-file");
const coverPhotoName = document.querySelector(".cover-photo-name");

function setInvalidState(control, invalid) {
    const field = control.closest(
        ".event-field-title, .event-field-start, .event-field-end, .event-field-location, .contact-field, .cover-photo-picker"
    );

    if (!field) return;

    field.classList.toggle("is-invalid", invalid);

    if (invalid) {
        control.setAttribute("aria-invalid", "true");
    } else {
        control.removeAttribute("aria-invalid");
    }
}

eventForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const invalidControls = [];

    requiredControls.forEach((control) => {
        const invalid = !control.checkValidity();
        setInvalidState(control, invalid);

        if (invalid) invalidControls.push(control);
    });

    invalidControls[0]?.focus({ preventScroll: true });
});

requiredControls.forEach((control) => {
    const updateField = () => {
        if (control.checkValidity()) setInvalidState(control, false);
    };

    control.addEventListener("input", updateField);
    control.addEventListener("change", updateField);
});

coverPhotoInput.addEventListener("change", () => {
    coverPhotoName.textContent = coverPhotoInput.files[0]?.name ?? "Nenhum arquivo selecionado";
});
