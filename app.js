const courseInput = document.querySelector('#course');
const duration = document.querySelector('#duration');
const results = document.querySelector('#results');
let months = 1;

const profiles = {
  'agentic ai': ['AI foundations and LLMs', 'Prompt engineering and tool use', 'Build agents with frameworks', 'Multi-agent workflows and deployment'],
  python: ['Python fundamentals', 'Data structures and functions', 'Files, APIs and packages', 'Build practical projects'],
  'web development': ['HTML and CSS foundations', 'JavaScript essentials', 'Frontend frameworks and APIs', 'Portfolio projects and deployment'],
  'data science': ['Python and data tools', 'Statistics and data cleaning', 'Machine learning fundamentals', 'End-to-end data projects'],
  'ui ux design': ['Design foundations and research', 'Wireframes and user flows', 'Visual design in Figma', 'Case studies and portfolio']
};

function topicsFor(course) {
  const lower = course.toLowerCase();
  const profile = Object.entries(profiles).find(function (entry) { return lower.includes(entry[0]) || entry[0].includes(lower); });
  return profile ? profile[1] : ['Understand ' + course + ' foundations', 'Practice core ' + course + ' skills', 'Build with ' + course, 'Create a showcase project'];
}

function youtube(query) {
  return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query);
}

function lessonFor(course, topic, dayOfWeek, week) {
  const lessons = [
    ['Learn the essential concepts of ' + topic, course + ' ' + topic + ' tutorial for beginners', 'Watch a focused lesson and write down five key ideas.'],
    ['Study ' + topic + ' step by step', course + ' ' + topic + ' explained', 'Pause often, repeat the example, and turn your notes into questions.'],
    ['Practice the basics of ' + topic, course + ' ' + topic + ' practice exercise', 'Complete one small exercise without copying the solution.'],
    ['Go deeper into ' + topic, course + ' advanced ' + topic + ' tutorial', 'Learn one deeper concept and add it to yesterday’s work.'],
    ['Build a mini project using ' + topic, course + ' ' + topic + ' project tutorial', 'Follow a project lesson, then personalize one part of it.'],
    ['Review and test your ' + topic + ' knowledge', course + ' ' + topic + ' interview questions quiz', 'Review notes, fix gaps, and explain the topic out loud.'],
    ['Apply week ' + week + ' learning in a practical challenge', course + ' ' + topic + ' project for beginners', 'Spend this session building, debugging, and documenting your progress.']
  ];
  return lessons[dayOfWeek];
}

function createRoadmap() {
  const course = courseInput.value.trim() || 'Agentic AI';
  const topics = topicsFor(course);
  const totalDays = months * 28;
  const totalWeeks = months * 4;
  const roadmap = document.querySelector('#roadmap');
  roadmap.innerHTML = '';

  for (let week = 1; week <= totalWeeks; week++) {
    const topicIndex = Math.min(Math.floor((week - 1) * topics.length / totalWeeks), topics.length - 1);
    const topic = topics[topicIndex];
    const startDay = (week - 1) * 7 + 1;
    let days = '';
    for (let dayOfWeek = 0; dayOfWeek < 7; dayOfWeek++) {
      const day = startDay + dayOfWeek;
      const lesson = lessonFor(course, topic, dayOfWeek, week);
      days += '<li class="day"><div class="day-number">DAY ' + day + '</div><div class="day-content"><h4>' + lesson[0] + '</h4><p>' + lesson[2] + '</p></div><a class="watch" href="' + youtube(lesson[1]) + '" target="_blank" rel="noopener">Watch free tutorial <span>↗</span></a></li>';
    }
    roadmap.insertAdjacentHTML('beforeend', '<article class="week-plan"><header><div><span>WEEK ' + week + '</span><h3>' + topic + '</h3></div><p>Days ' + startDay + '–' + (startDay + 6) + ' of your ' + totalDays + '-day plan</p></header><ol class="day-list">' + days + '</ol></article>');
  }

  const videos = [
    [course + ' complete course for beginners', 'Complete beginner course'],
    [course + ' tutorial project', 'Build a project'],
    [course + ' explained in 5 minutes', 'Quick introduction']
  ];
  document.querySelector('#video-grid').innerHTML = videos.map(function (video) {
    return '<a class="video" target="_blank" rel="noopener" href="' + youtube(video[0]) + '"><div class="play">▶</div><h3>' + video[0] + '</h3><small>' + video[1] + ' ↗</small></a>';
  }).join('');
  document.querySelector('#course-title').textContent = course;
  document.querySelector('#summary').textContent = 'A detailed ' + months + '-month plan with ' + totalDays + ' daily lessons and free tutorial links.';
  results.classList.remove('hidden');
  setTimeout(function () { document.querySelector('#progress-fill').style.width = '100%'; }, 80);
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

duration.addEventListener('click', function (event) {
  if (!event.target.matches('button')) return;
  months = Number(event.target.dataset.months);
  duration.querySelectorAll('button').forEach(function (button) { button.classList.toggle('active', button === event.target); });
});
document.querySelectorAll('[data-course]').forEach(function (button) {
  button.addEventListener('click', function () { courseInput.value = button.dataset.course; courseInput.focus(); });
});
document.querySelector('#build').addEventListener('click', createRoadmap);
courseInput.addEventListener('keydown', function (event) { if (event.key === 'Enter') createRoadmap(); });
document.querySelector('#restart').addEventListener('click', function () {
  results.classList.add('hidden');
  document.querySelector('#progress-fill').style.width = '0';
  courseInput.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
