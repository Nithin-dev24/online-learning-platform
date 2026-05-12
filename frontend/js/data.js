const COURSE_DATA = [
    {
        id: 1,
        title: "Web Development Bootcamp",
        description: "Build modern responsive websites using HTML, CSS, and JavaScript.",
        duration: "6 weeks",
        level: "Beginner",
        image: "https://via.placeholder.com/500x300.png?text=Web+Development",
        lessons: ["HTML basics", "CSS layout", "Responsive design", "JavaScript interactivity", "Deploy your site"]
    },
    {
        id: 2,
        title: "Java Spring MVC Essentials",
        description: "Learn Java Spring MVC fundamentals and create backend web applications.",
        duration: "8 weeks",
        level: "Intermediate",
        image: "https://via.placeholder.com/500x300.png?text=Spring+MVC",
        lessons: ["Spring Boot setup", "Controllers and views", "REST APIs", "Data handling", "Authentication fundamentals"]
    },
    {
        id: 3,
        title: "UI/UX Design Fundamentals",
        description: "Explore user experience, interface design, and workflow best practices.",
        duration: "4 weeks",
        level: "Beginner",
        image: "https://via.placeholder.com/500x300.png?text=UI%2FUX+Design",
        lessons: ["Design systems", "Typography", "Color theory", "Wireframes", "Prototyping"]
    },
    {
        id: 4,
        title: "Data Structures in Java",
        description: "Understand arrays, lists, stacks, queues, and tree structures in Java.",
        duration: "5 weeks",
        level: "Intermediate",
        image: "https://via.placeholder.com/500x300.png?text=Data+Structures",
        lessons: ["Arrays and lists", "Stacks and queues", "Trees", "Hash maps", "Algorithms and complexity"]
    },
    {
        id: 5,
        title: "Python for Beginners",
        description: "Start coding with Python using real exercises and project examples.",
        duration: "5 weeks",
        level: "Beginner",
        image: "https://via.placeholder.com/500x300.png?text=Python+Basics",
        lessons: ["Python syntax", "Functions", "Data collections", "File handling", "Mini projects"]
    }
];

function getCourseById(id) {
    return COURSE_DATA.find(course => course.id === Number(id));
}

async function fetchCourseData() {
    try {
        const response = await fetch('http://localhost:8090/api/courses');
        if (!response.ok) {
            throw new Error('API response not OK');
        }
        return await response.json();
    } catch (error) {
        return COURSE_DATA;
    }
}
