async function renderFeaturedCourses() {
    const courses = await fetchCourseData();
    const featuredContainer = document.getElementById('featuredCourses');
    if (!featuredContainer) {
        return;
    }
    featuredContainer.innerHTML = '';
    courses.slice(0, 3).forEach(course => {
        const card = document.createElement('article');
        card.className = 'course-card';
        card.innerHTML = `
            <div class="course-card-image" style="background-image: url('${course.image}')"></div>
            <div class="course-card-content">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-card-meta">
                    <span>${course.duration}</span>
                    <span>${course.level}</span>
                </div>
                <a class="btn" href="course-details.html?id=${course.id}">View Details</a>
            </div>
        `;
        featuredContainer.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedCourses();
});
