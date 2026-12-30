const viewer = document.querySelector('#avatar');
const loading = document.querySelector('#loading');
const resetButton = document.querySelector('#resetButton');
const cardButton = document.querySelector('#cardButton');
const profileCard = document.querySelector('#profileCard');
const animationSelect = document.querySelector('#animationSelect');

function formatAnimationName(name) {
  return name
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function populateAnimations() {
  const animations = viewer.availableAnimations || [];

  animationSelect.replaceChildren();

  if (!animations.length) {
    animationSelect.disabled = true;
    animationSelect.add(new Option('No animations', ''));
    return;
  }

  animations.forEach((name) => {
    animationSelect.add(new Option(formatAnimationName(name), name));
  });

  const preferredAnimation = animations.find((name) =>
    /^greeting$/i.test(name)
  ) || animations[0];

  animationSelect.value = preferredAnimation;
  animationSelect.disabled = false;
  viewer.animationName = preferredAnimation;
  viewer.play();
}

function hideLoader() {
  loading.classList.add('hidden');
}

viewer.addEventListener('load', () => {
  hideLoader();

  const textNode = viewer.model?.scene?.getObjectByName?.('Text');
  if (textNode) textNode.visible = false;

  populateAnimations();
});

animationSelect.addEventListener('change', () => {
  if (!animationSelect.value) return;
  viewer.animationName = animationSelect.value;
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
