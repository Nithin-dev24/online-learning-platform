let allCourses = [];

function renderCourseCards(courses) {
    const container = document.getElementById('courseList');
    container.innerHTML = '';
    if (courses.length === 0) {
        container.innerHTML = '<p class="empty-state">No courses match your search.</p>';
        return;
    }
    courses.forEach(course => {
        const card = document.createElement('article');
        card.className = 'course-card';
        const enrolled = isCourseEnrolled(course.id);
        card.innerHTML = `
            <div class="course-card-image" style="background-image: url('${course.image}')"></div>
            <div class="course-card-content">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-card-meta">
                    <span>${course.duration}</span>
                    <span>${course.level}</span>
                </div>
                <div class="course-card-actions">
                    <a class="btn btn-secondary" href="course-details.html?id=${course.id}">Details</a>
                    <button class="btn enroll-btn" data-course-id="${course.id}">${enrolled ? 'Enrolled' : 'Enroll'}</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
    attachEnrollListeners();
}

function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filterLevel = document.getElementById('filterLevel').value;
    const filtered = allCourses.filter(course => {
        const matchesTitle = course.title.toLowerCase().includes(searchTerm);
        const matchesLevel = filterLevel === 'all' || course.level === filterLevel;
        return matchesTitle && matchesLevel;
    });
    renderCourseCards(filtered);
}

function attachEnrollListeners() {
    document.querySelectorAll('.enroll-btn').forEach(button => {
        button.addEventListener('click', event => {
            const courseId = Number(event.target.dataset.courseId);
            enrollCourse(courseId);
            event.target.textContent = 'Enrolled';
            event.target.classList.add('btn-disabled');
        });
    });
}

async function initializeCourseList() {
    allCourses = await fetchCourseData();
    renderCourseCards(allCourses);
    attachEnrollListeners();
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('filterLevel').addEventListener('change', applyFilters);
}

document.addEventListener('DOMContentLoaded', initializeCourseList);
