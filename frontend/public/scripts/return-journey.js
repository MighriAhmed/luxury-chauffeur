/**
 * Toggle return-journey fields for forms with data-return-journey-form
 */
(function () {
  const controllers = new WeakMap();

  function isRoundTrip(form) {
    const checked = form.querySelector('input[name="transfer_type"]:checked');
    return checked?.value === 'round_trip';
  }

  function initReturnJourney(form) {
    const returnPanel = form.querySelector('[data-return-journey-panel]');
    const outboundLabel = form.querySelector('[data-outbound-label]');
    const outboundSection = form.querySelector('[data-outbound-section]');
    const returnFields = form.querySelectorAll('[data-return-field]');
    const pickupInput = form.querySelector('[data-outbound-pickup]');
    const dropoffInput = form.querySelector('[data-outbound-dropoff]');
    const isGetForm = form.method.toLowerCase() === 'get';

    const suggestReturnLocations = () => {
      const returnPickup = form.querySelector('[id$="-return-pickup"]');
      const returnDropoff = form.querySelector('[id$="-return-dropoff"]');
      if (!returnPickup || !returnDropoff || !pickupInput || !dropoffInput) return;
      if (!returnPickup.value.trim() && dropoffInput.value.trim()) {
        returnPickup.value = dropoffInput.value;
      }
      if (!returnDropoff.value.trim() && pickupInput.value.trim()) {
        returnDropoff.value = pickupInput.value;
      }
    };

    const setOpen = (open) => {
      if (!returnPanel) return;
      returnPanel.dataset.state = open ? 'open' : 'closed';
      returnPanel.setAttribute('aria-hidden', open ? 'false' : 'true');
      outboundLabel?.classList.toggle('hidden', !open);
      outboundSection?.classList.toggle('journey-section--paired', open);
      returnFields.forEach((field) => {
        field.disabled = !open;
        if (!isGetForm) field.required = open;
        if (!open) field.value = '';
      });
      if (open) suggestReturnLocations();
    };

    form.querySelectorAll('input[name="transfer_type"]').forEach((radio) => {
      radio.addEventListener('change', () => setOpen(isRoundTrip(form)));
    });

    pickupInput?.addEventListener('blur', () => {
      if (isRoundTrip(form)) suggestReturnLocations();
    });
    dropoffInput?.addEventListener('blur', () => {
      if (isRoundTrip(form)) suggestReturnLocations();
    });

    form.addEventListener('submit', () => {
      if (isRoundTrip(form)) {
        returnFields.forEach((field) => {
          field.disabled = false;
        });
      }
    });

    controllers.set(form, setOpen);
    setOpen(isRoundTrip(form));
  }

  function boot() {
    document.querySelectorAll('[data-return-journey-form]').forEach(initReturnJourney);
  }

  window.resetReturnJourney = function (form) {
    const setOpen = controllers.get(form);
    if (setOpen) setOpen(false);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
