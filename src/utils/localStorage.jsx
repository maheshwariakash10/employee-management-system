
const employees = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    password: "rahul123",
    role: "employee",
    tasks: [
      {
        id: 101,
        newTask: true,
        active: false,
        completed: false,
        failed: false,
        title: "Create Login Page",
        description: "Build a responsive login page with email and password fields.",
        taskDate: "2026-12-08",
        category: "Development"
      },
      {
        id: 102,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Fix Navbar",
        description: "Fix navbar responsiveness on mobile screens.",
        taskDate: "2026-12-09",
        category: "Development"
      },
      {
        id: 103,
        newTask: false,
        active: false,
        completed: true,
        failed: false,
        title: "Update User Profile",
        description: "Add profile editing functionality.",
        taskDate: "2026-12-07",
        category: "Development"
      },
      {
        id: 104,
        newTask: true,
        active: false,
        completed: false,
        failed: false,
        title: "Write Documentation",
        description: "Prepare project documentation.",
        taskDate: "2026-12-11",
        category: "Documentation"
      },
      {
        id: 105,
        newTask: false,
        active: false,
        completed: false,
        failed: true,
        title: "Test Login Functionality",
        description: "Test login validation and error handling.",
        taskDate: "2026-12-06",
        category: "Testing"
      },
      {
        id: 106,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Design Dashboard Cards",
        description: "Create reusable dashboard statistics cards.",
        taskDate: "2026-12-12",
        category: "Design"
      }
    ]
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@gmail.com",
    password: "priya123",
    role: "employee",
    tasks: [
      {
        id: 201,
        newTask: false,
        active: false,
        completed: true,
        failed: false,
        title: "Design Landing Page",
        description: "Create an attractive landing page.",
        taskDate: "2026-12-07",
        category: "Design"
      },
      {
        id: 202,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Create Registration Form",
        description: "Build a registration form with validation.",
        taskDate: "2026-12-09",
        category: "Development"
      },
      {
        id: 203,
        newTask: true,
        active: false,
        completed: false,
        failed: false,
        title: "Update Color Theme",
        description: "Improve the application's color scheme.",
        taskDate: "2026-12-10",
        category: "Design"
      },
      {
        id: 204,
        newTask: false,
        active: false,
        completed: false,
        failed: true,
        title: "Test Form Validation",
        description: "Check all input fields and validation messages.",
        taskDate: "2026-12-06",
        category: "Testing"
      },
      {
        id: 205,
        newTask: false,
        active: false,
        completed: true,
        failed: false,
        title: "Create Footer Component",
        description: "Develop a reusable footer component.",
        taskDate: "2026-12-07",
        category: "Development"
      },
      {
        id: 206,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Mobile UI Testing",
        description: "Test UI on different mobile screen sizes.",
        taskDate: "2026-12-13",
        category: "Testing"
      }
    ]
  },
  {
    id: 3,
    name: "Aman Gupta",
    email: "aman@gmail.com",
    password: "aman123",
    role: "employee",
    tasks: [
      {
        id: 301,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Build Employee Dashboard",
        description: "Create the main employee dashboard.",
        taskDate: "2026-12-08",
        category: "Development"
      },
      {
        id: 302,
        newTask: true,
        active: false,
        completed: false,
        failed: false,
        title: "Implement Search Feature",
        description: "Add search functionality for employee records.",
        taskDate: "2026-12-09",
        category: "Development"
      },
      {
        id: 303,
        newTask: false,
        active: false,
        completed: false,
        failed: true,
        title: "Fix Card Alignment",
        description: "Resolve dashboard card spacing issues.",
        taskDate: "2026-12-06",
        category: "Design"
      },
      {
        id: 304,
        newTask: false,
        active: false,
        completed: true,
        failed: false,
        title: "Create API Documentation",
        description: "Document planned API endpoints.",
        taskDate: "2026-12-07",
        category: "Documentation"
      },
      {
        id: 305,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Test Dashboard",
        description: "Perform functional testing of dashboard features.",
        taskDate: "2026-12-12",
        category: "Testing"
      },
      {
        id: 306,
        newTask: true,
        active: false,
        completed: false,
        failed: false,
        title: "Add Filter Options",
        description: "Add category and status filters to tasks.",
        taskDate: "2026-12-13",
        category: "Development"
      }
    ]
  },
  {
    id: 4,
    name: "Sneha Patel",
    email: "sneha@gmail.com",
    password: "sneha123",
    role: "employee",
    tasks: [
      {
        id: 401,
        newTask: true,
        active: false,
        completed: false,
        failed: false,
        title: "Create Task Management UI",
        description: "Design the task management section.",
        taskDate: "2026-12-08",
        category: "Design"
      },
      {
        id: 402,
        newTask: false,
        active: false,
        completed: true,
        failed: false,
        title: "Implement Task Cards",
        description: "Create reusable task cards with status labels.",
        taskDate: "2026-12-07",
        category: "Development"
      },
      {
        id: 403,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Add Task Categories",
        description: "Organize tasks into different categories.",
        taskDate: "2026-12-10",
        category: "Development"
      },
      {
        id: 404,
        newTask: false,
        active: false,
        completed: false,
        failed: true,
        title: "Check UI Responsiveness",
        description: "Fix responsive layout issues.",
        taskDate: "2026-12-06",
        category: "Testing"
      },
      {
        id: 405,
        newTask: true,
        active: false,
        completed: false,
        failed: false,
        title: "Update Task Icons",
        description: "Add icons for different task categories.",
        taskDate: "2026-12-12",
        category: "Design"
      },
      {
        id: 406,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Write UI Documentation",
        description: "Document reusable UI components.",
        taskDate: "2026-12-13",
        category: "Documentation"
      }
    ]
  },
  {
    id: 5,
    name: "Rohit Singh",
    email: "rohit@gmail.com",
    password: "rohit123",
    role: "employee",
    tasks: [
      {
        id: 501,
        newTask: false,
        active: false,
        completed: true,
        failed: false,
        title: "Implement LocalStorage",
        description: "Save employee and task data in localStorage.",
        taskDate: "2026-12-07",
        category: "Development"
      },
      {
        id: 502,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Add Login Authentication",
        description: "Implement demo login functionality.",
        taskDate: "2026-12-09",
        category: "Development"
      },
      {
        id: 503,
        newTask: true,
        active: false,
        completed: false,
        failed: false,
        title: "Fix Logout Functionality",
        description: "Resolve logout and session cleanup issues.",
        taskDate: "2026-12-10",
        category: "Testing"
      },
      {
        id: 504,
        newTask: false,
        active: false,
        completed: false,
        failed: true,
        title: "Create Admin Dashboard",
        description: "Build an admin dashboard to monitor employee tasks.",
        taskDate: "2026-12-06",
        category: "Development"
      },
      {
        id: 505,
        newTask: false,
        active: false,
        completed: true,
        failed: false,
        title: "Test Data Persistence",
        description: "Verify task data remains after page refresh.",
        taskDate: "2026-12-07",
        category: "Testing"
      },
      {
        id: 506,
        newTask: false,
        active: true,
        completed: false,
        failed: false,
        title: "Improve Dashboard Layout",
        description: "Improve spacing and typography.",
        taskDate: "2026-12-13",
        category: "Design"
      }
    ]
  }
];

const admin = [
  {
    id: 101,
    name: "Admin",
    email: "admin@gmail.com",
    password: "admin123",
    role: "admin"
  }
];

export const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage=()=>{

    const employees= localStorage.getItem('employees')
    console.log(JSON.parse(employees))

    const admin= localStorage.getItem('admin')
    console.log(JSON.parse(admin))
}
