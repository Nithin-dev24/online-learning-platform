async function renderDashboard() {
    const allCourses = await fetchCourseData();
    const enrolledIds = getEnrolledCourseIds();
    const dashboardContainer = document.getElementById('dashboardContainer');
    if (!dashboardContainer) {
        return;
    }
    if (enrolledIds.length === 0) {
        dashboardContainer.innerHTML = `
            <div class="empty-state-card">
                <h2>No enrolled courses yet</h2>
                <p>Browse the course catalog and enroll in a course to start tracking your learning progress.</p>
                <a class="btn" href="courses.html">Browse Courses</a>
            </div>
        `;
        return;
    }

    const enrolledCourses = allCourses.filter(course => enrolledIds.includes(course.id));
    dashboardContainer.innerHTML = '';
    enrolledCourses.forEach(course => {
        const progressData = getCourseProgress(course.id);
        const percent = calculateProgressFromLessonList(course.id, course.lessons.length);
        const card = document.createElement('article');
        card.className = 'dashboard-card';
        card.innerHTML = `
            <div class="dashboard-card-body">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="dashboard-meta">
                    <span>${course.duration}</span>
                    <span>${course.level}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percent}%"></div>
                </div>
                <div class="progress-status">${percent}% complete</div>
                <div class="dashboard-actions">
                    <a class="btn btn-secondary" href="course-details.html?id=${course.id}">Continue</a>
                </div>
            </div>
        `;
        dashboardContainer.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', renderDashboard);
