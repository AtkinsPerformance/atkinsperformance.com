document.querySelectorAll('[data-plan]').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector(`input[name="membership"][value="${link.dataset.plan}"]`).checked = true;
  });
});

const dob = document.getElementById('dob');
const guardianFields = document.getElementById('guardianFields');

function updateGuardianFields() {
  const adultFrom = new Date(dob.value);
  adultFrom.setFullYear(adultFrom.getFullYear() + 18);
  const under18 = adultFrom > new Date();
  guardianFields.hidden = !under18;
  guardianFields.disabled = !under18;
}
dob.addEventListener('input', updateGuardianFields);
updateGuardianFields();
