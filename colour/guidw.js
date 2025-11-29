// Handle tab switching
const tabs = document.querySelectorAll('.prep-tab');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // remove active classes
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    // activate clicked tab
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');

    // smooth scroll to content top
    document.querySelector('.prep-content').scrollIntoView({ behavior: 'smooth' });
  });
});


