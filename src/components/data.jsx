import { CiMap} from "react-icons/ci";
import { FaImages,FaCreditCard} from "react-icons/fa";
export const cardData = [
    {
        id: 1,
        img: <CiMap />,
        title: "Books Library",
        description: "The gradual accumulation of information about atomic and small-scale behaviour...",
        color:"#e74040",
        bgColor:"#ffdcd1"
    },

        {
        id: 2,
        img: <FaImages />,
        title: "Market Analysis",
        description: "The gradual accumulation of information about atomic and small-scale behaviour...",
        color:"#2dc071",
        bgColor:"#b9eaa8"
    },

        {
        id: 3,
        img: <FaCreditCard  />,
        title: "50+ online courses",
        description: "The gradual accumulation of information about atomic and small-scale behaviour...",
        color:"#e3a6f0",
        bgColor:"#b2e3ff"
    },
]



export const coursesData = [
    {
        id: 1,
        img: "./1.png",
        department: "Graphic Design",
        title: "UI & UX Design",
        rating: "4.7",
        description:
        "Unlock your creativity with our UI & UX course! Learn essential design principles, master industry-leading tools, and create stunning visuals to bring your ideas to life.",
        sales: "80",
        price: "$11.99",
        discount: "$4.99",
        duration: "22hr 30min",
        lessons: "64 Lessons",
    },

    {
        id: 2,
        img: "./2.png",
        department: "Software Development",
        title: "Project Design",
        rating: "4.6",
        description:"Transform ideas into actionable plans with our Project Design course!Learn to structure, organize, and execute projects effectively using professional tools and techniques",
        sales: "160",
        price: "$15.99",
        discount: "$7.99",
        duration: "30hr 30min",
        lessons: "121 Lessons",
    },
    
    {
        
        id: 3,
        img: "./3.png",
        department: "Web development",
        title: "HTML & CSS",
        rating: "4.9",
        description:
        "Build the foundation of web development with our HTML & CSS course! Learn to create stunning, responsive websites from scratch with hands-on projects and practical skills.",
        sales: "288",
        price: "$10.99",
        discount: "$8.99",
        duration: "16hr 40min",
        lessons: "107 Lessons",
    }
]


export const reviewData = [
    {
        id: 1,
        stars: "★★★★★",
        img: "./Person1.png",
        description:
        "This course exceeded my expectations! The content was well-organized, the xplanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it to anyone looking to learn!",
        name: "Gamal Mahmoud",
        job: "Software Engineer",
    },

    {
        id: 2,
        stars:"★★★★☆",
        img: "./Person2.png",
        description:
        "This course exceeded my expectations! The content was well-organized explanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it to anyone looking to learn!",
        name: "Omar Mohamed",
        job: "developer",
    },

    {
    id: 3,
    stars: "★★★★☆",
    img: "./Person3.png",
    description:
    "This course exceeded my expectations! The content was well-organized explanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it to anyone looking to learn!",
    name: "Islam Tarek",
    job: "Designer",
    }

]