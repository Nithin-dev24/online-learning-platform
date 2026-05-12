const STORAGE_KEY_ENROLLED = 'learnhub_enrolled';
const STORAGE_KEY_PROGRESS = 'learnhub_progress';

function getEnrolledCourseIds() {
    const raw = localStorage.getItem(STORAGE_KEY_ENROLLED);
    return raw ? JSON.parse(raw) : [];
}

function saveEnrolledCourseIds(ids) {
    localStorage.setItem(STORAGE_KEY_ENROLLED, JSON.stringify(ids));
}

function getProgressData() {
    const raw = localStorage.getItem(STORAGE_KEY_PROGRESS);
    return raw ? JSON.parse(raw) : {};
}

function saveProgressData(progressData) {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progressData));
}

function isCourseEnrolled(courseId) {
    return getEnrolledCourseIds().includes(courseId);
}

function enrollCourse(courseId) {
    const enrolled = getEnrolledCourseIds();
    if (!enrolled.includes(courseId)) {
        enrolled.push(courseId);
        saveEnrolledCourseIds(enrolled);
    }
    const progressData = getProgressData();
    if (!progressData[courseId]) {
        progressData[courseId] = { lessons: {}, percent: 0 };
        saveProgressData(progressData);
    }
}

function getCourseProgress(courseId) {
    const progressData = getProgressData();
    return progressData[courseId] || { lessons: {}, percent: 0 };
}

function updateLessonState(courseId, lessonIndex, completed, lessonCount) {
    const progressData = getProgressData();
    if (!progressData[courseId]) {
        progressData[courseId] = { lessons: {}, percent: 0 };
    }
    progressData[courseId].lessons[lessonIndex] = completed;
    const completedCount = Object.values(progressData[courseId].lessons).filter(Boolean).length;
    progressData[courseId].percent = lessonCount > 0 ? Math.round((completedCount / lessonCount) * 100) : 0;
    saveProgressData(progressData);
    return progressData[courseId].percent;
}

function calculateProgressFromLessonList(courseId, lessonCount) {
    const progressData = getCourseProgress(courseId);
    const completedCount = Object.values(progressData.lessons).filter(Boolean).length;
    return lessonCount > 0 ? Math.round((completedCount / lessonCount) * 100) : 0;
}
