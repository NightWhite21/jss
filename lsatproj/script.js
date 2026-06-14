window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
function loadIframe() {
    const wrapper = document.getElementById('playlist');
    wrapper.innerHTML = '<iframe src="https://open.spotify.com/embed/album/61zY9kJjuZoV88GN6ym0R2?utm_source=generator" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allowfullscreen></iframe>';
}