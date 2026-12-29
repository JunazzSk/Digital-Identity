const viewer = document.querySelector('#avatar');
const loading = document.querySelector('#loading');
const resetButton = document.querySelector('#resetButton');
const cardButton = document.querySelector('#cardButton');
const profileCard = document.querySelector('#profileCard');

function hideLoader() {
  loading.classList.add('hidden');
}

viewer.addEventListener('load', () => {
  hideLoader();

  const textNode = viewer.model?.scene?.getObjectByName?.('Text');
  if (textNode) textNode.visible = false;

  viewer.animationName = 'mixamo.com';
  viewer.play();
});

const hideLoadedLoader = () => {
  if (viewer.loaded) hideLoader();
};

hideLoadedLoader();
setTimeout(hideLoadedLoader, 100);
setTimeout(hideLoader, 8000);

viewer.addEventListener('error', () => {
  loading.innerHTML = '<span style="color:#9ba49f;font-size:13px">Could not load the 3D model</span>';
});

cardButton.addEventListener('click', () => {
  profileCard.classList.toggle('open');
});

resetButton.addEventListener('click', () => {
  viewer.cameraOrbit = '0deg 75deg 105%';
  viewer.fieldOfView = 'auto';
  viewer.jumpCameraToGoal();
});
