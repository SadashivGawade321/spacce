function launchSatellite(id) {
  const satellite = document.getElementById(id);
  if (!satellite.classList.contains('orbiting')) {
    satellite.classList.add('orbiting');
  }
}
