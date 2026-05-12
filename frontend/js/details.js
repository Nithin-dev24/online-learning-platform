function getQueryParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

function updateProgressText(courseId, totalLessons) {
    const progressData = getCourseProgress(courseId);
    const completedCount = Object.values(progressData.lessons).filter(Boolean).length;
    const percent = calculateProgressFromLessonList(courseId, totalLessons);
    const progressElement = document.getElementById('detailProgress');
    if (progressElement) {
        progressElement.textContent = `${percent}% complete (${completedCount}/${totalLessons} lessons)`;
    }
    const progressFill = document.querySelector('.detail-progress-fill');
    if (progressFill) {
        progressFill.style.width = `${percent}%`;
    }
    const completeBadge = document.getElementById('completionBadge');
    if (completeBadge) {
        completeBadge.textContent = percent === 100 ? 'Completed' : 'In Progress';
        completeBadge.classList.toggle('badge-complete', percent === 100);
    }
}

function renderCourseLessons(course) {
    const lessonSection = document.getElementById('lessonSection');
    if (!lessonSection) {
        return;
    }
    const progressData = getCourseProgress(course.id);
    const lessons = course.lessons || [];
    lessonSection.innerHTML = `
        <div class="lesson-header">
            <h2>Lessons</h2>
            <p>Mark each lesson complete to update your progress.</p>
        </div>
        <div class="lesson-list"></div>
    `;

    const listContainer = lessonSection.querySelector('.lesson-list');
    lessons.forEach((lesson, index) => {
        const isChecked = Boolean(progressData.lessons[index]);
        const item = document.createElement('label');
        item.className = 'lesson-item';
        item.innerHTML = `
            <input type="checkbox" data-lesson-index="${index}" ${isChecked ? 'checked' : ''}>
            <span>${lesson}</span>
        `;
        listContainer.appendChild(item);
    });

    listContainer.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', event => {
            const target = event.target;
            const lessonIndex = Number(target.dataset.lessonIndex);
            updateLessonState(course.id, lessonIndex, target.checked, lessons.length);
            updateProgressText(course.id, lessons.length);
        });
    });
}

async function renderCourseDetail() {
    const courseId = Number(getQueryParameter('id'));
    if (!courseId) {
        document.getElementById('courseDetail').innerHTML = '<p>Course not found.</p>';
        return;
    }
    const courses = await fetchCourseData();
    const course = courses.find(item => item.id === courseId);
    if (!course) {
        document.getElementById('courseDetail').innerHTML = '<p>Course not found.</p>';
        return;
    }

    const enrolled = isCourseEnrolled(course.id);
    document.getElementById('courseDetail').innerHTML = `
        <article class="detail-card">
            <div class="detail-image" style="background-image: url('${course.image}')"></div>
            <div class="detail-content">
                <div class="detail-tags">
                    <span>${course.level}</span>
                    <span>${course.duration}</span>
                </div>
                <h1>${course.title}</h1>
                <p>${course.description}</p>
                <div class="detail-progress-bar">
                    <div class="detail-progress-fill"></div>
                </div>
                <div class="detail-progress-text" id="detailProgress"></div>
                <div id="completionBadge" class="badge">${enrolled ? 'Enrolled' : 'Not enrolled'}</div>
                <div class="detail-actions">
                    <button id="enrollButton" class="btn">${enrolled ? 'Continue Learning' : 'Enroll Now'}</button>
                    <a class="btn btn-secondary" href="courses.html">Back to Courses</a>
                </div>
            </div>
        </article>
    `;

    document.getElementById('enrollButton').addEventListener('click', () => {
        enrollCourse(course.id);
        document.getElementById('enrollButton').textContent = 'Continue Learning';
        document.getElementById('completionBadge').textContent = 'Enrolled';
    });

    renderCourseLessons(course);
}

document.addEventListener('DOMContentLoaded', renderCourseDetail);
