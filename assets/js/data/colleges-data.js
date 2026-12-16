/* Shared University & College Directory Data + Card Renderers */
(function (global) {
  const topCollegesData = {
  "Management": [
    {
      "initials": "IIMK",
      "accent": "#1d4ed8",
      "name": "IIMK - Indian Institute of Management",
      "location": "Kozhikode, Kerala",
      "rating": "",
      "program": "MBA/PGDM",
      "fee": "₹ 23.60 L Total Fees"
    },
    {
      "initials": "FMS",
      "accent": "#111111",
      "name": "FMS Delhi Faculty of Management Studies",
      "location": "New Delhi, Delhi NCR",
      "rating": "10/10",
      "program": "MBA/PGDM",
      "fee": "₹ 1.23 L First Year Fees"
    },
    {
      "initials": "IIMA",
      "accent": "#1e3a8a",
      "name": "IIMA - Indian Institute of Management",
      "location": "Ahmedabad, Gujarat",
      "rating": "",
      "program": "Executive MBA",
      "fee": "₹ 36.20 L Total Fees"
    },
    {
      "initials": "SPJIMR",
      "accent": "#4338ca",
      "name": "SP Jain [SPJIMR]",
      "location": "Mumbai, Maharashtra",
      "rating": "",
      "program": "PG Diploma in Management",
      "fee": "₹ 24.99 L Total Fees"
    },
    {
      "initials": "IIFT",
      "accent": "#1d4ed8",
      "name": "IIFT Delhi Indian Institute of Foreign Trade",
      "location": "New Delhi, Delhi NCR",
      "rating": "",
      "program": "MBA/PGDM",
      "fee": "₹ 22.53 L Total Fees"
    },
    {
      "initials": "IIMB",
      "accent": "#b91c1c",
      "name": "IIM Bangalore - Indian Institute of Management",
      "location": "Bangalore, Karnataka",
      "rating": "8.7/10",
      "program": "BBA/BBM",
      "fee": "₹ 4.50 L Total Fees"
    }
  ],
  "Engineering": [
    {
      "initials": "IITM",
      "accent": "#991b1b",
      "name": "IIT Madras - Indian Institute of Technology",
      "location": "Chennai, Tamil Nadu",
      "rating": "9.4/10",
      "program": "BE/B.Tech",
      "fee": "₹ 8.95 L Total Fees"
    },
    {
      "initials": "IITD",
      "accent": "#b91c1c",
      "name": "IIT Delhi - Indian Institute of Technology",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.3/10",
      "program": "BE/B.Tech",
      "fee": "₹ 8.60 L Total Fees"
    },
    {
      "initials": "IITB",
      "accent": "#1e3a8a",
      "name": "IIT Bombay - Indian Institute of Technology",
      "location": "Mumbai, Maharashtra",
      "rating": "9.5/10",
      "program": "BE/B.Tech",
      "fee": "₹ 9.10 L Total Fees"
    },
    {
      "initials": "BITS",
      "accent": "#1d4ed8",
      "name": "BITS Pilani - Birla Institute of Technology",
      "location": "Pilani, Rajasthan",
      "rating": "9.1/10",
      "program": "BE/B.Tech",
      "fee": "₹ 22.40 L Total Fees"
    },
    {
      "initials": "VIT",
      "accent": "#1e40af",
      "name": "VIT Vellore - Vellore Institute of Technology",
      "location": "Vellore, Tamil Nadu",
      "rating": "8.8/10",
      "program": "BE/B.Tech",
      "fee": "₹ 7.80 L Total Fees"
    },
    {
      "initials": "UU",
      "accent": "#9f1c33",
      "name": "Uttaranchal University",
      "location": "Dehradun, Uttarakhand",
      "rating": "8.9/10",
      "program": "B.Tech CSE",
      "fee": "₹ 6.40 L Total Fees"
    }
  ],
  "Medical": [
    {
      "initials": "AIIMS",
      "accent": "#1d4ed8",
      "name": "AIIMS - All India Institute of Medical Sciences",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.6/10",
      "program": "MBBS",
      "fee": "₹ 1,628 Total Fees"
    },
    {
      "initials": "CMC",
      "accent": "#1e3a8a",
      "name": "CMC Vellore - Christian Medical College",
      "location": "Vellore, Tamil Nadu",
      "rating": "9.2/10",
      "program": "MBBS",
      "fee": "₹ 2.65 L Total Fees"
    },
    {
      "initials": "JIPMER",
      "accent": "#0f766e",
      "name": "JIPMER - Jawaharlal Institute of Postgraduate Medical",
      "location": "Puducherry",
      "rating": "9.1/10",
      "program": "MBBS",
      "fee": "₹ 42,000 Total Fees"
    },
    {
      "initials": "KMC",
      "accent": "#b91c1c",
      "name": "Kasturba Medical College [KMC]",
      "location": "Manipal, Karnataka",
      "rating": "8.9/10",
      "program": "MBBS",
      "fee": "₹ 70.90 L Total Fees"
    },
    {
      "initials": "MAMC",
      "accent": "#111111",
      "name": "Maulana Azad Medical College [MAMC]",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.0/10",
      "program": "MBBS",
      "fee": "₹ 15,450 Total Fees"
    },
    {
      "initials": "KGMU",
      "accent": "#991b1b",
      "name": "King George's Medical University [KGMU]",
      "location": "Lucknow, Uttar Pradesh",
      "rating": "8.8/10",
      "program": "MBBS",
      "fee": "₹ 2.46 L Total Fees"
    }
  ],
  "Science": [
    {
      "initials": "IISc",
      "accent": "#111111",
      "name": "IISc - Indian Institute of Science",
      "location": "Bangalore, Karnataka",
      "rating": "9.5/10",
      "program": "B.Sc (Research)",
      "fee": "₹ 1.25 L Total Fees"
    },
    {
      "initials": "HINDU",
      "accent": "#1e3a8a",
      "name": "Hindu College, University of Delhi",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.1/10",
      "program": "B.Sc (Hons)",
      "fee": "₹ 78,450 Total Fees"
    },
    {
      "initials": "MIRANDA",
      "accent": "#1d4ed8",
      "name": "Miranda House, University of Delhi",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.2/10",
      "program": "B.Sc (Hons)",
      "fee": "₹ 64,200 Total Fees"
    },
    {
      "initials": "STEPHEN",
      "accent": "#991b1b",
      "name": "St. Stephen's College, University of Delhi",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.0/10",
      "program": "B.Sc (Hons)",
      "fee": "₹ 1.32 L Total Fees"
    },
    {
      "initials": "LOYOLA",
      "accent": "#1e40af",
      "name": "Loyola College",
      "location": "Chennai, Tamil Nadu",
      "rating": "8.9/10",
      "program": "B.Sc Data Science",
      "fee": "₹ 1.45 L Total Fees"
    },
    {
      "initials": "XAVIER",
      "accent": "#b91c1c",
      "name": "St. Xavier's College",
      "location": "Mumbai, Maharashtra",
      "rating": "8.8/10",
      "program": "B.Sc IT",
      "fee": "₹ 1.18 L Total Fees"
    }
  ],
  "Arts": [
    {
      "initials": "LSR",
      "accent": "#1e3a8a",
      "name": "Lady Shri Ram College for Women [LSR]",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.3/10",
      "program": "BA (Hons)",
      "fee": "₹ 68,900 Total Fees"
    },
    {
      "initials": "STEPHEN",
      "accent": "#991b1b",
      "name": "St. Stephen's College, University of Delhi",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.2/10",
      "program": "BA (Hons) Economics",
      "fee": "₹ 1.28 L Total Fees"
    },
    {
      "initials": "HINDU",
      "accent": "#1d4ed8",
      "name": "Hindu College, University of Delhi",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.1/10",
      "program": "BA (Hons) Political Science",
      "fee": "₹ 72,300 Total Fees"
    },
    {
      "initials": "CHRIST",
      "accent": "#1e40af",
      "name": "Christ University",
      "location": "Bangalore, Karnataka",
      "rating": "8.8/10",
      "program": "BA Psychology",
      "fee": "₹ 2.85 L Total Fees"
    },
    {
      "initials": "JMI",
      "accent": "#0f766e",
      "name": "Jamia Millia Islamia [JMI]",
      "location": "New Delhi, Delhi NCR",
      "rating": "8.9/10",
      "program": "BA Mass Media",
      "fee": "₹ 24,600 Total Fees"
    },
    {
      "initials": "PRESI",
      "accent": "#111111",
      "name": "Presidency University",
      "location": "Kolkata, West Bengal",
      "rating": "8.7/10",
      "program": "BA (Hons) English",
      "fee": "₹ 18,400 Total Fees"
    }
  ],
  "Commerce": [
    {
      "initials": "SRCC",
      "accent": "#1d4ed8",
      "name": "Shri Ram College of Commerce [SRCC]",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.5/10",
      "program": "B.Com (Hons)",
      "fee": "₹ 92,400 Total Fees"
    },
    {
      "initials": "HINDU",
      "accent": "#1e3a8a",
      "name": "Hindu College, University of Delhi",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.1/10",
      "program": "B.Com (Hons)",
      "fee": "₹ 76,800 Total Fees"
    },
    {
      "initials": "HANSRAJ",
      "accent": "#b91c1c",
      "name": "Hansraj College, University of Delhi",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.0/10",
      "program": "B.Com (Hons)",
      "fee": "₹ 79,500 Total Fees"
    },
    {
      "initials": "NMIMS",
      "accent": "#991b1b",
      "name": "Narsee Monjee College of Commerce & Economics",
      "location": "Mumbai, Maharashtra",
      "rating": "8.9/10",
      "program": "B.Com",
      "fee": "₹ 1.55 L Total Fees"
    },
    {
      "initials": "LOYOLA",
      "accent": "#1e40af",
      "name": "Loyola College",
      "location": "Chennai, Tamil Nadu",
      "rating": "8.9/10",
      "program": "B.Com Corporate",
      "fee": "₹ 1.62 L Total Fees"
    },
    {
      "initials": "CHRIST",
      "accent": "#111111",
      "name": "Christ University",
      "location": "Bangalore, Karnataka",
      "rating": "8.8/10",
      "program": "B.Com (Hons)",
      "fee": "₹ 3.45 L Total Fees"
    }
  ],
  "Education": [
    {
      "initials": "CIE",
      "accent": "#1e3a8a",
      "name": "Central Institute of Education [CIE], DU",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.1/10",
      "program": "B.Ed",
      "fee": "₹ 21,800 Total Fees"
    },
    {
      "initials": "JMI",
      "accent": "#0f766e",
      "name": "Jamia Millia Islamia [JMI]",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.0/10",
      "program": "B.Ed",
      "fee": "₹ 14,200 Total Fees"
    },
    {
      "initials": "RIE",
      "accent": "#1d4ed8",
      "name": "Regional Institute of Education [NCERT]",
      "location": "Ajmer, Rajasthan",
      "rating": "8.9/10",
      "program": "B.Sc B.Ed Integrated",
      "fee": "₹ 36,500 Total Fees"
    },
    {
      "initials": "BHU",
      "accent": "#b91c1c",
      "name": "Banaras Hindu University [BHU]",
      "location": "Varanasi, Uttar Pradesh",
      "rating": "9.0/10",
      "program": "B.Ed",
      "fee": "₹ 18,900 Total Fees"
    },
    {
      "initials": "LPU",
      "accent": "#c2410c",
      "name": "Lovely Professional University [LPU]",
      "location": "Jalandhar, Punjab",
      "rating": "8.6/10",
      "program": "B.Ed",
      "fee": "₹ 1.60 L Total Fees"
    },
    {
      "initials": "AMITY",
      "accent": "#1e40af",
      "name": "Amity Institute of Education",
      "location": "Noida, Uttar Pradesh",
      "rating": "8.5/10",
      "program": "B.Ed",
      "fee": "₹ 2.40 L Total Fees"
    }
  ],
  "Pharmacy": [
    {
      "initials": "JAMIA",
      "accent": "#0f766e",
      "name": "Jamia Hamdard University",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.2/10",
      "program": "B.Pharm",
      "fee": "₹ 5.40 L Total Fees"
    },
    {
      "initials": "NIPER",
      "accent": "#1e3a8a",
      "name": "NIPER Mohali - National Institute of Pharmaceutical",
      "location": "Mohali, Punjab",
      "rating": "9.3/10",
      "program": "M.Pharm",
      "fee": "₹ 1.98 L Total Fees"
    },
    {
      "initials": "ICT",
      "accent": "#1d4ed8",
      "name": "Institute of Chemical Technology [ICT]",
      "location": "Mumbai, Maharashtra",
      "rating": "9.1/10",
      "program": "B.Pharm",
      "fee": "₹ 3.42 L Total Fees"
    },
    {
      "initials": "MCOPS",
      "accent": "#b91c1c",
      "name": "Manipal College of Pharmaceutical Sciences",
      "location": "Manipal, Karnataka",
      "rating": "8.9/10",
      "program": "B.Pharm",
      "fee": "₹ 11.20 L Total Fees"
    },
    {
      "initials": "BITS",
      "accent": "#1e40af",
      "name": "BITS Pilani - Department of Pharmacy",
      "location": "Pilani, Rajasthan",
      "rating": "9.0/10",
      "program": "B.Pharm (Hons)",
      "fee": "₹ 21.80 L Total Fees"
    },
    {
      "initials": "DIPSAR",
      "accent": "#111111",
      "name": "Delhi Pharmaceutical Sciences & Research University",
      "location": "New Delhi, Delhi NCR",
      "rating": "8.8/10",
      "program": "B.Pharm",
      "fee": "₹ 1.44 L Total Fees"
    }
  ],
  "Paramedical": [
    {
      "initials": "AIIMS",
      "accent": "#1d4ed8",
      "name": "AIIMS - Allied & Paramedical Sciences",
      "location": "New Delhi, Delhi NCR",
      "rating": "9.5/10",
      "program": "B.Sc Medical Technology",
      "fee": "₹ 4,200 Total Fees"
    },
    {
      "initials": "PGIMER",
      "accent": "#1e3a8a",
      "name": "PGIMER - Postgraduate Institute of Medical Education",
      "location": "Chandigarh",
      "rating": "9.3/10",
      "program": "B.Sc Paramedical",
      "fee": "₹ 18,600 Total Fees"
    },
    {
      "initials": "CMC",
      "accent": "#0f766e",
      "name": "CMC Vellore - Allied Health Sciences",
      "location": "Vellore, Tamil Nadu",
      "rating": "9.1/10",
      "program": "BPT / B.Sc MLT",
      "fee": "₹ 1.35 L Total Fees"
    },
    {
      "initials": "MCHP",
      "accent": "#b91c1c",
      "name": "Manipal College of Health Professions",
      "location": "Manipal, Karnataka",
      "rating": "8.9/10",
      "program": "BPT Physiotherapy",
      "fee": "₹ 7.60 L Total Fees"
    },
    {
      "initials": "SRIHER",
      "accent": "#1e40af",
      "name": "Sri Ramachandra Institute of Higher Education",
      "location": "Chennai, Tamil Nadu",
      "rating": "8.7/10",
      "program": "B.Sc Allied Health",
      "fee": "₹ 4.50 L Total Fees"
    },
    {
      "initials": "JAMIA",
      "accent": "#111111",
      "name": "Jamia Hamdard - School of Nursing & Allied Health",
      "location": "New Delhi, Delhi NCR",
      "rating": "8.8/10",
      "program": "BPT / B.Optom",
      "fee": "₹ 4.80 L Total Fees"
    }
  ],
  "Computer Applications": [
    {
      "initials": "CHRIST",
      "accent": "#1e40af",
      "name": "Christ University",
      "location": "Bangalore, Karnataka",
      "rating": "9.0/10",
      "program": "BCA / MCA",
      "fee": "₹ 4.65 L Total Fees"
    },
    {
      "initials": "SICSR",
      "accent": "#b91c1c",
      "name": "Symbiosis Institute of Computer Studies [SICSR]",
      "location": "Pune, Maharashtra",
      "rating": "8.9/10",
      "program": "BCA",
      "fee": "₹ 6.30 L Total Fees"
    },
    {
      "initials": "NIT-T",
      "accent": "#1e3a8a",
      "name": "NIT Trichy - National Institute of Technology",
      "location": "Tiruchirappalli, Tamil Nadu",
      "rating": "9.4/10",
      "program": "MCA",
      "fee": "₹ 2.85 L Total Fees"
    },
    {
      "initials": "VIT",
      "accent": "#1d4ed8",
      "name": "VIT Vellore - School of Computer Science",
      "location": "Vellore, Tamil Nadu",
      "rating": "8.9/10",
      "program": "BCA / MCA",
      "fee": "₹ 3.30 L Total Fees"
    },
    {
      "initials": "CU",
      "accent": "#9f1c33",
      "name": "Chandigarh University [CU Online]",
      "location": "Mohali, Punjab",
      "rating": "8.8/10",
      "program": "Online MCA",
      "fee": "₹ 1.40 L Total Fees"
    },
    {
      "initials": "JAIN",
      "accent": "#111111",
      "name": "JAIN (Deemed-to-be University) Online",
      "location": "Bangalore, Karnataka",
      "rating": "8.7/10",
      "program": "Online BCA / MCA",
      "fee": "₹ 1.60 L Total Fees"
    }
  ]
};

  const allCollegesList = [
  {
    "id": 1,
    "slug": "iimk",
    "stream": "Management",
    "initials": "IIMK",
    "accent": "#1d4ed8",
    "name": "IIMK - Indian Institute of Management",
    "institutionType": "Public / Autonomous Institute",
    "category": "Management",
    "established": 1961,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++ & IoE",
    "campusArea": "54 Acres",
    "totalStudents": "2,540+",
    "totalStudentsNum": 2540,
    "totalFaculty": "181+",
    "totalFacultyNum": 181,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 11,80,000 / year",
    "placementRate": 89,
    "avgCtcLpa": 31.7,
    "highestCtcLpa": 74.5,
    "roiMultiple": 1.3,
    "location": "Kozhikode, Kerala",
    "country": "India",
    "city": "Kozhikode",
    "district": "Kozhikode Urban",
    "state": "Kerala",
    "address": "Academic Block & Institutional Campus Road, Kozhikode, Kerala",
    "pinCode": "673570",
    "mapsUrl": "https://maps.google.com/?q=IIMK%20-%20Indian%20Institute%20of%20Management%2C%20Kozhikode%2C%20Kerala",
    "website": "https://www.iimk.edu.in",
    "email": "admissions@iimk.edu.in",
    "phone": "+91 11 2659 1017",
    "altPhone": "+91 98110 20029",
    "rating": "8.7/10",
    "ratingScore": 8.7,
    "ratingOutOf5": 4.3,
    "reviewCount": 277,
    "program": "MBA/PGDM",
    "degreeLevel": "Postgraduate",
    "fee": "₹ 23.60 L Total Fees",
    "feeLakhs": 23.6,
    "image": "./images/courses/mba.jpg",
    "gallery": [
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "iimk-course-1",
        "name": "BBA Honours",
        "subtitle": "Business Analytics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Build strong foundations in finance, marketing, and organizational leadership.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 6,68,667",
        "totalFee": "₹ 20.06 L",
        "eligibility": "10+2 with 60% + Aptitude"
      },
      {
        "id": "iimk-course-2",
        "name": "Integrated BBA + MBA",
        "subtitle": "5-Year IPM Track",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Dual-degree management pathway combining liberal foundations and core MBA.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 4,21,200",
        "totalFee": "₹ 21.06 L",
        "eligibility": "10+2 + IPMAT / Interview"
      },
      {
        "id": "iimk-course-3",
        "name": "MBA / PGDM",
        "subtitle": "Global Strategy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Case-method residential management degree with corporate consulting immersion.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 12,98,000",
        "totalFee": "₹ 25.96 L",
        "eligibility": "Graduation 50% + CAT / GMAT"
      },
      {
        "id": "iimk-course-4",
        "name": "Online MBA",
        "subtitle": "Executive Flexible",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Weekend live mentorship, capstone projects, and placement career services.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 13,57,000",
        "totalFee": "₹ 27.14 L",
        "eligibility": "Bachelor Degree (UGC)"
      },
      {
        "id": "iimk-course-5",
        "name": "Ph.D. Management",
        "subtitle": "Doctoral Fellow (FPM)",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Funded doctoral research track in strategy, organizational behavior, and economics.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 3,18,500",
        "totalFee": "₹ 12.74 L",
        "eligibility": "MBA / Master Degree + Research Proposal"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 39,
        "ctc": 37.4
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 41.8
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 35.5
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 29.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "BBA Honours · Batch 2025",
        "rating": 4.5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at IIMK combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Kozhikode."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "MBA / PGDM · Alumni 2024",
        "rating": 4.2,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Kozhikode. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.3,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Integrated BBA + MBA · Batch 2024",
        "rating": 4.4,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.3,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is IIMK - Indian Institute of Management recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, IIMK - Indian Institute of Management (IIMK) holds NAAC A++ & IoE accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 11,80,000 / year (flagship MBA/PGDM fee: ₹ 23.60 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at IIMK Kozhikode?",
        "a": "In recent placement drives, IIMK achieved a 89% placement rate with an average package of ₹ 31.7 LPA and a highest package reaching ₹ 74.5 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 54-acre Kozhikode campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "IIMK - Indian Institute of Management, established in 1961 in Kozhikode, Kerala, is a premier public / autonomous institute recognized with NAAC A++ & IoE accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in MBA/PGDM across a 54-acre smart campus with 181+ dedicated faculty and 2,540+ learners, the institution consistently achieves a 89% placement record with strong industry partnerships."
  },
  {
    "id": 2,
    "slug": "fms",
    "stream": "Management",
    "initials": "FMS",
    "accent": "#111111",
    "name": "FMS Delhi Faculty of Management Studies",
    "institutionType": "Public / Autonomous Institute",
    "category": "Management",
    "established": 1968,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "73 Acres",
    "totalStudents": "2,880+",
    "totalStudentsNum": 2880,
    "totalFaculty": "192+",
    "totalFacultyNum": 192,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 61,500 / year",
    "placementRate": 92,
    "avgCtcLpa": 11.6,
    "highestCtcLpa": 27.3,
    "roiMultiple": 9.4,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=FMS%20Delhi%20Faculty%20of%20Management%20Studies%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.fms.edu.in",
    "email": "admissions@fms.edu.in",
    "phone": "+91 11 2659 1034",
    "altPhone": "+91 98110 20058",
    "rating": "10/10",
    "ratingScore": 10,
    "ratingOutOf5": 5,
    "reviewCount": 314,
    "program": "MBA/PGDM",
    "degreeLevel": "Postgraduate",
    "fee": "₹ 1.23 L First Year Fees",
    "feeLakhs": 1.23,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/mba.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "fms-course-1",
        "name": "BBA Honours",
        "subtitle": "Business Analytics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Build strong foundations in finance, marketing, and organizational leadership.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 35,000",
        "totalFee": "₹ 1.05 L",
        "eligibility": "10+2 with 60% + Aptitude"
      },
      {
        "id": "fms-course-2",
        "name": "Integrated BBA + MBA",
        "subtitle": "5-Year IPM Track",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Dual-degree management pathway combining liberal foundations and core MBA.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 22,000",
        "totalFee": "₹ 1.10 L",
        "eligibility": "10+2 + IPMAT / Interview"
      },
      {
        "id": "fms-course-3",
        "name": "MBA / PGDM",
        "subtitle": "Global Strategy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Case-method residential management degree with corporate consulting immersion.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 67,500",
        "totalFee": "₹ 1.35 L",
        "eligibility": "Graduation 50% + CAT / GMAT"
      },
      {
        "id": "fms-course-4",
        "name": "Online MBA",
        "subtitle": "Executive Flexible",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Weekend live mentorship, capstone projects, and placement career services.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 70,500",
        "totalFee": "₹ 1.41 L",
        "eligibility": "Bachelor Degree (UGC)"
      },
      {
        "id": "fms-course-5",
        "name": "Ph.D. Management",
        "subtitle": "Doctoral Fellow (FPM)",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Funded doctoral research track in strategy, organizational behavior, and economics.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 16,500",
        "totalFee": "₹ 66,000",
        "eligibility": "MBA / Master Degree + Research Proposal"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 40,
        "ctc": 13.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 15.3
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 13
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 10.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "BBA Honours · Batch 2025",
        "rating": 5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at FMS combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "MBA / PGDM · Alumni 2024",
        "rating": 4.9,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Integrated BBA + MBA · Batch 2024",
        "rating": 5,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Scholarship & Aid · 2025",
        "rating": 5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is FMS Delhi Faculty of Management Studies recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, FMS Delhi Faculty of Management Studies (FMS) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 61,500 / year (flagship MBA/PGDM fee: ₹ 1.23 L First Year Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at FMS New Delhi?",
        "a": "In recent placement drives, FMS achieved a 92% placement rate with an average package of ₹ 11.6 LPA and a highest package reaching ₹ 27.3 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 73-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "FMS Delhi Faculty of Management Studies, established in 1968 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in MBA/PGDM across a 73-acre smart campus with 192+ dedicated faculty and 2,880+ learners, the institution consistently achieves a 92% placement record with strong industry partnerships."
  },
  {
    "id": 3,
    "slug": "iima",
    "stream": "Management",
    "initials": "IIMA",
    "accent": "#1e3a8a",
    "name": "IIMA - Indian Institute of Management",
    "institutionType": "Public / Autonomous Institute",
    "category": "Management",
    "established": 1975,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++ & IoE",
    "campusArea": "92 Acres",
    "totalStudents": "3,220+",
    "totalStudentsNum": 3220,
    "totalFaculty": "201+",
    "totalFacultyNum": 201,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 18,10,000 / year",
    "placementRate": 95,
    "avgCtcLpa": 30.6,
    "highestCtcLpa": 71.9,
    "roiMultiple": 0.8,
    "location": "Ahmedabad, Gujarat",
    "country": "India",
    "city": "Ahmedabad",
    "district": "Ahmedabad Urban",
    "state": "Gujarat",
    "address": "Academic Block & Institutional Campus Road, Ahmedabad, Gujarat",
    "pinCode": "380015",
    "mapsUrl": "https://maps.google.com/?q=IIMA%20-%20Indian%20Institute%20of%20Management%2C%20Ahmedabad%2C%20Gujarat",
    "website": "https://www.iima.edu.in",
    "email": "admissions@iima.edu.in",
    "phone": "+91 11 2659 1051",
    "altPhone": "+91 98110 20087",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 351,
    "program": "Executive MBA",
    "degreeLevel": "Postgraduate",
    "fee": "₹ 36.20 L Total Fees",
    "feeLakhs": 36.2,
    "image": "./images/loc/ahemdabad.webp",
    "gallery": [
      "./images/loc/ahemdabad.webp",
      "./images/courses/mba.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/delhi.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "iima-course-1",
        "name": "BBA Honours",
        "subtitle": "Business Analytics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Build strong foundations in finance, marketing, and organizational leadership.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 10,25,667",
        "totalFee": "₹ 30.77 L",
        "eligibility": "10+2 with 60% + Aptitude"
      },
      {
        "id": "iima-course-2",
        "name": "Integrated BBA + MBA",
        "subtitle": "5-Year IPM Track",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Dual-degree management pathway combining liberal foundations and core MBA.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 6,46,200",
        "totalFee": "₹ 32.31 L",
        "eligibility": "10+2 + IPMAT / Interview"
      },
      {
        "id": "iima-course-3",
        "name": "MBA / PGDM",
        "subtitle": "Global Strategy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Case-method residential management degree with corporate consulting immersion.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 19,91,000",
        "totalFee": "₹ 39.82 L",
        "eligibility": "Graduation 50% + CAT / GMAT"
      },
      {
        "id": "iima-course-4",
        "name": "Online MBA",
        "subtitle": "Executive Flexible",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Weekend live mentorship, capstone projects, and placement career services.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 20,81,500",
        "totalFee": "₹ 41.63 L",
        "eligibility": "Bachelor Degree (UGC)"
      },
      {
        "id": "iima-course-5",
        "name": "Ph.D. Management",
        "subtitle": "Doctoral Fellow (FPM)",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Funded doctoral research track in strategy, organizational behavior, and economics.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 4,88,750",
        "totalFee": "₹ 19.55 L",
        "eligibility": "MBA / Master Degree + Research Proposal"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 41,
        "ctc": 36.1
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 40.4
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 34.3
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 28.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "BBA Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at IIMA combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Ahmedabad."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "MBA / PGDM · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Ahmedabad. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Integrated BBA + MBA · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is IIMA - Indian Institute of Management recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, IIMA - Indian Institute of Management (IIMA) holds NAAC A++ & IoE accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 18,10,000 / year (flagship Executive MBA fee: ₹ 36.20 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at IIMA Ahmedabad?",
        "a": "In recent placement drives, IIMA achieved a 95% placement rate with an average package of ₹ 30.6 LPA and a highest package reaching ₹ 71.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 92-acre Ahmedabad campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "IIMA - Indian Institute of Management, established in 1975 in Ahmedabad, Gujarat, is a premier public / autonomous institute recognized with NAAC A++ & IoE accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in Executive MBA across a 92-acre smart campus with 201+ dedicated faculty and 3,220+ learners, the institution consistently achieves a 95% placement record with strong industry partnerships."
  },
  {
    "id": 4,
    "slug": "spjimr",
    "stream": "Management",
    "initials": "SPJIMR",
    "accent": "#4338ca",
    "name": "SP Jain [SPJIMR]",
    "institutionType": "Private / Deemed University",
    "category": "Management",
    "established": 2007,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "111 Acres",
    "totalStudents": "3,560+",
    "totalStudentsNum": 3560,
    "totalFaculty": "209+",
    "totalFacultyNum": 209,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 12,49,500 / year",
    "placementRate": 98,
    "avgCtcLpa": 31.6,
    "highestCtcLpa": 74.3,
    "roiMultiple": 1.3,
    "location": "Mumbai, Maharashtra",
    "country": "India",
    "city": "Mumbai",
    "district": "Mumbai Urban",
    "state": "Maharashtra",
    "address": "Academic Block & Institutional Campus Road, Mumbai, Maharashtra",
    "pinCode": "400058",
    "mapsUrl": "https://maps.google.com/?q=SP%20Jain%20%5BSPJIMR%5D%2C%20Mumbai%2C%20Maharashtra",
    "website": "https://www.spjimr.edu.in",
    "email": "admissions@spjimr.edu.in",
    "phone": "+91 11 2659 1068",
    "altPhone": "+91 98110 20116",
    "rating": "9/10",
    "ratingScore": 9,
    "ratingOutOf5": 4.5,
    "reviewCount": 388,
    "program": "PG Diploma in Management",
    "degreeLevel": "Postgraduate",
    "fee": "₹ 24.99 L Total Fees",
    "feeLakhs": 24.99,
    "image": "./images/loc/mumbai.webp",
    "gallery": [
      "./images/loc/mumbai.webp",
      "./images/courses/mba.jpg",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "spjimr-course-1",
        "name": "BBA Honours",
        "subtitle": "Business Analytics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Build strong foundations in finance, marketing, and organizational leadership.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 7,08,000",
        "totalFee": "₹ 21.24 L",
        "eligibility": "10+2 with 60% + Aptitude"
      },
      {
        "id": "spjimr-course-2",
        "name": "Integrated BBA + MBA",
        "subtitle": "5-Year IPM Track",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Dual-degree management pathway combining liberal foundations and core MBA.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 4,46,000",
        "totalFee": "₹ 22.30 L",
        "eligibility": "10+2 + IPMAT / Interview"
      },
      {
        "id": "spjimr-course-3",
        "name": "MBA / PGDM",
        "subtitle": "Global Strategy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Case-method residential management degree with corporate consulting immersion.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 13,74,500",
        "totalFee": "₹ 27.49 L",
        "eligibility": "Graduation 50% + CAT / GMAT"
      },
      {
        "id": "spjimr-course-4",
        "name": "Online MBA",
        "subtitle": "Executive Flexible",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Weekend live mentorship, capstone projects, and placement career services.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 14,37,000",
        "totalFee": "₹ 28.74 L",
        "eligibility": "Bachelor Degree (UGC)"
      },
      {
        "id": "spjimr-course-5",
        "name": "Ph.D. Management",
        "subtitle": "Doctoral Fellow (FPM)",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Funded doctoral research track in strategy, organizational behavior, and economics.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 3,37,250",
        "totalFee": "₹ 13.49 L",
        "eligibility": "MBA / Master Degree + Research Proposal"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 42,
        "ctc": 37.3
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 41.7
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 35.4
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 29.7
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "BBA Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at SPJIMR combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Mumbai."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "MBA / PGDM · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Mumbai. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Integrated BBA + MBA · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is SP Jain [SPJIMR] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, SP Jain [SPJIMR] (SPJIMR) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 12,49,500 / year (flagship PG Diploma in Management fee: ₹ 24.99 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at SPJIMR Mumbai?",
        "a": "In recent placement drives, SPJIMR achieved a 98% placement rate with an average package of ₹ 31.6 LPA and a highest package reaching ₹ 74.3 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 111-acre Mumbai campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "SP Jain [SPJIMR], established in 2007 in Mumbai, Maharashtra, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in PG Diploma in Management across a 111-acre smart campus with 209+ dedicated faculty and 3,560+ learners, the institution consistently achieves a 98% placement record with strong industry partnerships."
  },
  {
    "id": 5,
    "slug": "iift",
    "stream": "Management",
    "initials": "IIFT",
    "accent": "#1d4ed8",
    "name": "IIFT Delhi Indian Institute of Foreign Trade",
    "institutionType": "Public / Autonomous Institute",
    "category": "Management",
    "established": 1989,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "130 Acres",
    "totalStudents": "3,900+",
    "totalStudentsNum": 3900,
    "totalFaculty": "217+",
    "totalFacultyNum": 217,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 11,26,500 / year",
    "placementRate": 88,
    "avgCtcLpa": 27.6,
    "highestCtcLpa": 64.9,
    "roiMultiple": 1.2,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=IIFT%20Delhi%20Indian%20Institute%20of%20Foreign%20Trade%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.iift.edu.in",
    "email": "admissions@iift.edu.in",
    "phone": "+91 11 2659 1085",
    "altPhone": "+91 98110 20145",
    "rating": "9.1/10",
    "ratingScore": 9.1,
    "ratingOutOf5": 4.5,
    "reviewCount": 425,
    "program": "MBA/PGDM",
    "degreeLevel": "Postgraduate",
    "fee": "₹ 22.53 L Total Fees",
    "feeLakhs": 22.53,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/mba.jpg",
      "./images/loc/pune.webp",
      "./images/courses/btech.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "iift-course-1",
        "name": "BBA Honours",
        "subtitle": "Business Analytics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Build strong foundations in finance, marketing, and organizational leadership.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 6,38,333",
        "totalFee": "₹ 19.15 L",
        "eligibility": "10+2 with 60% + Aptitude"
      },
      {
        "id": "iift-course-2",
        "name": "Integrated BBA + MBA",
        "subtitle": "5-Year IPM Track",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Dual-degree management pathway combining liberal foundations and core MBA.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 4,02,200",
        "totalFee": "₹ 20.11 L",
        "eligibility": "10+2 + IPMAT / Interview"
      },
      {
        "id": "iift-course-3",
        "name": "MBA / PGDM",
        "subtitle": "Global Strategy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Case-method residential management degree with corporate consulting immersion.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 12,39,000",
        "totalFee": "₹ 24.78 L",
        "eligibility": "Graduation 50% + CAT / GMAT"
      },
      {
        "id": "iift-course-4",
        "name": "Online MBA",
        "subtitle": "Executive Flexible",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "Weekend live mentorship, capstone projects, and placement career services.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 12,95,500",
        "totalFee": "₹ 25.91 L",
        "eligibility": "Bachelor Degree (UGC)"
      },
      {
        "id": "iift-course-5",
        "name": "Ph.D. Management",
        "subtitle": "Doctoral Fellow (FPM)",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Funded doctoral research track in strategy, organizational behavior, and economics.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 3,04,250",
        "totalFee": "₹ 12.17 L",
        "eligibility": "MBA / Master Degree + Research Proposal"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 43,
        "ctc": 32.6
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 36.4
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 30.9
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 25.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "BBA Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at IIFT combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "MBA / PGDM · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Integrated BBA + MBA · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is IIFT Delhi Indian Institute of Foreign Trade recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, IIFT Delhi Indian Institute of Foreign Trade (IIFT) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 11,26,500 / year (flagship MBA/PGDM fee: ₹ 22.53 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at IIFT New Delhi?",
        "a": "In recent placement drives, IIFT achieved a 88% placement rate with an average package of ₹ 27.6 LPA and a highest package reaching ₹ 64.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 130-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "IIFT Delhi Indian Institute of Foreign Trade, established in 1989 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in MBA/PGDM across a 130-acre smart campus with 217+ dedicated faculty and 3,900+ learners, the institution consistently achieves a 88% placement record with strong industry partnerships."
  },
  {
    "id": 6,
    "slug": "iimb",
    "stream": "Management",
    "initials": "IIMB",
    "accent": "#b91c1c",
    "name": "IIM Bangalore - Indian Institute of Management",
    "institutionType": "Public / Autonomous Institute",
    "category": "Management",
    "established": 1996,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++ & IoE",
    "campusArea": "149 Acres",
    "totalStudents": "4,240+",
    "totalStudentsNum": 4240,
    "totalFaculty": "326+",
    "totalFacultyNum": 326,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 2,25,000 / year",
    "placementRate": 91,
    "avgCtcLpa": 10.6,
    "highestCtcLpa": 24.9,
    "roiMultiple": 2.4,
    "location": "Bangalore, Karnataka",
    "country": "India",
    "city": "Bangalore",
    "district": "Bangalore Urban",
    "state": "Karnataka",
    "address": "Academic Block & Institutional Campus Road, Bangalore, Karnataka",
    "pinCode": "560076",
    "mapsUrl": "https://maps.google.com/?q=IIM%20Bangalore%20-%20Indian%20Institute%20of%20Management%2C%20Bangalore%2C%20Karnataka",
    "website": "https://www.iimb.edu.in",
    "email": "admissions@iimb.edu.in",
    "phone": "+91 11 2659 1102",
    "altPhone": "+91 98110 20174",
    "rating": "8.7/10",
    "ratingScore": 8.7,
    "ratingOutOf5": 4.3,
    "reviewCount": 462,
    "program": "BBA/BBM",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 4.50 L Total Fees",
    "feeLakhs": 4.5,
    "image": "./images/loc/banglore.webp",
    "gallery": [
      "./images/loc/banglore.webp",
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "iimb-course-1",
        "name": "BBA Honours",
        "subtitle": "Business Analytics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Build strong foundations in finance, marketing, and organizational leadership.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 1,27,333",
        "totalFee": "₹ 3.82 L",
        "eligibility": "10+2 with 60% + Aptitude"
      },
      {
        "id": "iimb-course-2",
        "name": "Integrated BBA + MBA",
        "subtitle": "5-Year IPM Track",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Dual-degree management pathway combining liberal foundations and core MBA.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 80,400",
        "totalFee": "₹ 4.02 L",
        "eligibility": "10+2 + IPMAT / Interview"
      },
      {
        "id": "iimb-course-3",
        "name": "MBA / PGDM",
        "subtitle": "Global Strategy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Case-method residential management degree with corporate consulting immersion.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 2,47,500",
        "totalFee": "₹ 4.95 L",
        "eligibility": "Graduation 50% + CAT / GMAT"
      },
      {
        "id": "iimb-course-4",
        "name": "Online MBA",
        "subtitle": "Executive Flexible",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Weekend live mentorship, capstone projects, and placement career services.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 2,58,500",
        "totalFee": "₹ 5.17 L",
        "eligibility": "Bachelor Degree (UGC)"
      },
      {
        "id": "iimb-course-5",
        "name": "Ph.D. Management",
        "subtitle": "Doctoral Fellow (FPM)",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Funded doctoral research track in strategy, organizational behavior, and economics.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 60,750",
        "totalFee": "₹ 2.43 L",
        "eligibility": "MBA / Master Degree + Research Proposal"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 44,
        "ctc": 12.5
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 14
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 11.9
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 10
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "BBA Honours · Batch 2025",
        "rating": 4.5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at IIMB combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Bangalore."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "MBA / PGDM · Alumni 2024",
        "rating": 4.2,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Bangalore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.3,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Integrated BBA + MBA · Batch 2024",
        "rating": 4.4,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.3,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is IIM Bangalore - Indian Institute of Management recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, IIM Bangalore - Indian Institute of Management (IIMB) holds NAAC A++ & IoE accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,25,000 / year (flagship BBA/BBM fee: ₹ 4.50 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at IIMB Bangalore?",
        "a": "In recent placement drives, IIMB achieved a 91% placement rate with an average package of ₹ 10.6 LPA and a highest package reaching ₹ 24.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 149-acre Bangalore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "IIM Bangalore - Indian Institute of Management, established in 1996 in Bangalore, Karnataka, is a premier public / autonomous institute recognized with NAAC A++ & IoE accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BBA/BBM across a 149-acre smart campus with 326+ dedicated faculty and 4,240+ learners, the institution consistently achieves a 91% placement record with strong industry partnerships."
  },
  {
    "id": 7,
    "slug": "iitm",
    "stream": "Engineering",
    "initials": "IITM",
    "accent": "#991b1b",
    "name": "IIT Madras - Indian Institute of Technology",
    "institutionType": "Public / Autonomous Institute",
    "category": "Engineering",
    "established": 1958,
    "affiliation": "AICTE & UGC",
    "accreditation": "NAAC A++ & IoE",
    "campusArea": "168 Acres",
    "totalStudents": "4,580+",
    "totalStudentsNum": 4580,
    "totalFaculty": "327+",
    "totalFacultyNum": 327,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 2,98,333 / year",
    "placementRate": 94,
    "avgCtcLpa": 14.7,
    "highestCtcLpa": 34.5,
    "roiMultiple": 1.6,
    "location": "Chennai, Tamil Nadu",
    "country": "India",
    "city": "Chennai",
    "district": "Chennai Urban",
    "state": "Tamil Nadu",
    "address": "Academic Block & Institutional Campus Road, Chennai, Tamil Nadu",
    "pinCode": "600036",
    "mapsUrl": "https://maps.google.com/?q=IIT%20Madras%20-%20Indian%20Institute%20of%20Technology%2C%20Chennai%2C%20Tamil%20Nadu",
    "website": "https://www.iitm.edu.in",
    "email": "admissions@iitm.edu.in",
    "phone": "+91 11 2659 1119",
    "altPhone": "+91 98110 20203",
    "rating": "9.4/10",
    "ratingScore": 9.4,
    "ratingOutOf5": 4.7,
    "reviewCount": 499,
    "program": "BE/B.Tech",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 8.95 L Total Fees",
    "feeLakhs": 8.95,
    "image": "./images/loc/chennai.webp",
    "gallery": [
      "./images/loc/chennai.webp",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "iitm-course-1",
        "name": "B.Tech CSE",
        "subtitle": "AI & Systems",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Lab-intensive systems engineering, cloud scale, and machine learning curriculum.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 1,90,250",
        "totalFee": "₹ 7.61 L",
        "eligibility": "10+2 PCM + JEE Main / Adv."
      },
      {
        "id": "iitm-course-2",
        "name": "B.Tech Electronics",
        "subtitle": "VLSI & Embedded",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Chip architecture, robotics, and communication signal systems engineering.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,99,750",
        "totalFee": "₹ 7.99 L",
        "eligibility": "10+2 PCM + National Entrance"
      },
      {
        "id": "iitm-course-3",
        "name": "M.Tech Data & AI",
        "subtitle": "Postgraduate Labs",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Research-backed graduate specialization in deep learning and distributed systems.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 4,92,500",
        "totalFee": "₹ 9.85 L",
        "eligibility": "B.Tech + GATE Score"
      },
      {
        "id": "iitm-course-4",
        "name": "M.Tech Engineering",
        "subtitle": "Executive Hybrid",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Applied postgraduate engineering designed for R&D and technology leads.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 5,14,500",
        "totalFee": "₹ 10.29 L",
        "eligibility": "B.E/B.Tech + 2 Yrs Experience"
      },
      {
        "id": "iitm-course-5",
        "name": "Ph.D. Engineering",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Full-time funded doctoral fellowship across autonomous labs and patent incubation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,20,750",
        "totalFee": "₹ 4.83 L",
        "eligibility": "M.Tech / B.Tech (CGPA 8.0+) + Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 38,
        "ctc": 17.3
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 19.4
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 16.5
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 13.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "B.Tech CSE · Batch 2025",
        "rating": 4.9,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at IITM combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Chennai."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "M.Tech Data & AI · Alumni 2024",
        "rating": 4.6,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Chennai. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.7,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "B.Tech Electronics · Batch 2024",
        "rating": 4.8,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.7,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.9,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is IIT Madras - Indian Institute of Technology recognized by AICTE & UGC and NAAC?",
        "a": "Yes, IIT Madras - Indian Institute of Technology (IITM) holds NAAC A++ & IoE accreditation and recognized AICTE & UGC approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,98,333 / year (flagship BE/B.Tech fee: ₹ 8.95 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at IITM Chennai?",
        "a": "In recent placement drives, IITM achieved a 94% placement rate with an average package of ₹ 14.7 LPA and a highest package reaching ₹ 34.5 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 168-acre Chennai campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "IIT Madras - Indian Institute of Technology, established in 1958 in Chennai, Tamil Nadu, is a premier public / autonomous institute recognized with NAAC A++ & IoE accreditation and AICTE & UGC approvals. Offering flagship UG, PG, and Doctoral programs in BE/B.Tech across a 168-acre smart campus with 327+ dedicated faculty and 4,580+ learners, the institution consistently achieves a 94% placement record with strong industry partnerships."
  },
  {
    "id": 8,
    "slug": "iitd",
    "stream": "Engineering",
    "initials": "IITD",
    "accent": "#b91c1c",
    "name": "IIT Delhi - Indian Institute of Technology",
    "institutionType": "Public / Autonomous Institute",
    "category": "Engineering",
    "established": 1965,
    "affiliation": "AICTE & UGC",
    "accreditation": "NAAC A++ & IoE",
    "campusArea": "187 Acres",
    "totalStudents": "4,920+",
    "totalStudentsNum": 4920,
    "totalFaculty": "328+",
    "totalFacultyNum": 328,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 2,86,667 / year",
    "placementRate": 97,
    "avgCtcLpa": 12.6,
    "highestCtcLpa": 29.6,
    "roiMultiple": 1.5,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=IIT%20Delhi%20-%20Indian%20Institute%20of%20Technology%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.iitd.edu.in",
    "email": "admissions@iitd.edu.in",
    "phone": "+91 11 2659 1136",
    "altPhone": "+91 98110 20232",
    "rating": "9.3/10",
    "ratingScore": 9.3,
    "ratingOutOf5": 4.7,
    "reviewCount": 536,
    "program": "BE/B.Tech",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 8.60 L Total Fees",
    "feeLakhs": 8.6,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "iitd-course-1",
        "name": "B.Tech CSE",
        "subtitle": "AI & Systems",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Lab-intensive systems engineering, cloud scale, and machine learning curriculum.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 1,82,750",
        "totalFee": "₹ 7.31 L",
        "eligibility": "10+2 PCM + JEE Main / Adv."
      },
      {
        "id": "iitd-course-2",
        "name": "B.Tech Electronics",
        "subtitle": "VLSI & Embedded",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Chip architecture, robotics, and communication signal systems engineering.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,92,000",
        "totalFee": "₹ 7.68 L",
        "eligibility": "10+2 PCM + National Entrance"
      },
      {
        "id": "iitd-course-3",
        "name": "M.Tech Data & AI",
        "subtitle": "Postgraduate Labs",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Research-backed graduate specialization in deep learning and distributed systems.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 4,73,000",
        "totalFee": "₹ 9.46 L",
        "eligibility": "B.Tech + GATE Score"
      },
      {
        "id": "iitd-course-4",
        "name": "M.Tech Engineering",
        "subtitle": "Executive Hybrid",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Applied postgraduate engineering designed for R&D and technology leads.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 4,94,500",
        "totalFee": "₹ 9.89 L",
        "eligibility": "B.E/B.Tech + 2 Yrs Experience"
      },
      {
        "id": "iitd-course-5",
        "name": "Ph.D. Engineering",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Full-time funded doctoral fellowship across autonomous labs and patent incubation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,16,000",
        "totalFee": "₹ 4.64 L",
        "eligibility": "M.Tech / B.Tech (CGPA 8.0+) + Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 39,
        "ctc": 14.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 16.6
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 14.1
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 11.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "B.Tech CSE · Batch 2025",
        "rating": 4.9,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at IITD combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "M.Tech Data & AI · Alumni 2024",
        "rating": 4.6,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.7,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "B.Tech Electronics · Batch 2024",
        "rating": 4.8,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.7,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.9,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is IIT Delhi - Indian Institute of Technology recognized by AICTE & UGC and NAAC?",
        "a": "Yes, IIT Delhi - Indian Institute of Technology (IITD) holds NAAC A++ & IoE accreditation and recognized AICTE & UGC approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,86,667 / year (flagship BE/B.Tech fee: ₹ 8.60 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at IITD New Delhi?",
        "a": "In recent placement drives, IITD achieved a 97% placement rate with an average package of ₹ 12.6 LPA and a highest package reaching ₹ 29.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 187-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "IIT Delhi - Indian Institute of Technology, established in 1965 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ & IoE accreditation and AICTE & UGC approvals. Offering flagship UG, PG, and Doctoral programs in BE/B.Tech across a 187-acre smart campus with 328+ dedicated faculty and 4,920+ learners, the institution consistently achieves a 97% placement record with strong industry partnerships."
  },
  {
    "id": 9,
    "slug": "iitb",
    "stream": "Engineering",
    "initials": "IITB",
    "accent": "#1e3a8a",
    "name": "IIT Bombay - Indian Institute of Technology",
    "institutionType": "Public / Autonomous Institute",
    "category": "Engineering",
    "established": 1972,
    "affiliation": "AICTE & UGC",
    "accreditation": "NAAC A++ & IoE",
    "campusArea": "206 Acres",
    "totalStudents": "5,260+",
    "totalStudentsNum": 5260,
    "totalFaculty": "329+",
    "totalFacultyNum": 329,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 3,03,333 / year",
    "placementRate": 87,
    "avgCtcLpa": 13.6,
    "highestCtcLpa": 32,
    "roiMultiple": 1.5,
    "location": "Mumbai, Maharashtra",
    "country": "India",
    "city": "Mumbai",
    "district": "Mumbai Urban",
    "state": "Maharashtra",
    "address": "Academic Block & Institutional Campus Road, Mumbai, Maharashtra",
    "pinCode": "400058",
    "mapsUrl": "https://maps.google.com/?q=IIT%20Bombay%20-%20Indian%20Institute%20of%20Technology%2C%20Mumbai%2C%20Maharashtra",
    "website": "https://www.iitb.edu.in",
    "email": "admissions@iitb.edu.in",
    "phone": "+91 11 2659 1153",
    "altPhone": "+91 98110 20261",
    "rating": "9.5/10",
    "ratingScore": 9.5,
    "ratingOutOf5": 4.8,
    "reviewCount": 573,
    "program": "BE/B.Tech",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 9.10 L Total Fees",
    "feeLakhs": 9.1,
    "image": "./images/loc/mumbai.webp",
    "gallery": [
      "./images/loc/mumbai.webp",
      "./images/courses/btech.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/delhi.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "iitb-course-1",
        "name": "B.Tech CSE",
        "subtitle": "AI & Systems",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Lab-intensive systems engineering, cloud scale, and machine learning curriculum.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 1,93,250",
        "totalFee": "₹ 7.73 L",
        "eligibility": "10+2 PCM + JEE Main / Adv."
      },
      {
        "id": "iitb-course-2",
        "name": "B.Tech Electronics",
        "subtitle": "VLSI & Embedded",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Chip architecture, robotics, and communication signal systems engineering.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 2,03,000",
        "totalFee": "₹ 8.12 L",
        "eligibility": "10+2 PCM + National Entrance"
      },
      {
        "id": "iitb-course-3",
        "name": "M.Tech Data & AI",
        "subtitle": "Postgraduate Labs",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Research-backed graduate specialization in deep learning and distributed systems.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 5,00,500",
        "totalFee": "₹ 10.01 L",
        "eligibility": "B.Tech + GATE Score"
      },
      {
        "id": "iitb-course-4",
        "name": "M.Tech Engineering",
        "subtitle": "Executive Hybrid",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Applied postgraduate engineering designed for R&D and technology leads.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 5,23,000",
        "totalFee": "₹ 10.46 L",
        "eligibility": "B.E/B.Tech + 2 Yrs Experience"
      },
      {
        "id": "iitb-course-5",
        "name": "Ph.D. Engineering",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Full-time funded doctoral fellowship across autonomous labs and patent incubation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,22,750",
        "totalFee": "₹ 4.91 L",
        "eligibility": "M.Tech / B.Tech (CGPA 8.0+) + Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 40,
        "ctc": 16
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 18
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 15.2
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 12.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "B.Tech CSE · Batch 2025",
        "rating": 5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at IITB combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Mumbai."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "M.Tech Data & AI · Alumni 2024",
        "rating": 4.7,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Mumbai. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.8,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "B.Tech Electronics · Batch 2024",
        "rating": 4.9,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.8,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is IIT Bombay - Indian Institute of Technology recognized by AICTE & UGC and NAAC?",
        "a": "Yes, IIT Bombay - Indian Institute of Technology (IITB) holds NAAC A++ & IoE accreditation and recognized AICTE & UGC approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 3,03,333 / year (flagship BE/B.Tech fee: ₹ 9.10 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at IITB Mumbai?",
        "a": "In recent placement drives, IITB achieved a 87% placement rate with an average package of ₹ 13.6 LPA and a highest package reaching ₹ 32 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 206-acre Mumbai campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "IIT Bombay - Indian Institute of Technology, established in 1972 in Mumbai, Maharashtra, is a premier public / autonomous institute recognized with NAAC A++ & IoE accreditation and AICTE & UGC approvals. Offering flagship UG, PG, and Doctoral programs in BE/B.Tech across a 206-acre smart campus with 329+ dedicated faculty and 5,260+ learners, the institution consistently achieves a 87% placement record with strong industry partnerships."
  },
  {
    "id": 10,
    "slug": "bits",
    "stream": "Engineering",
    "initials": "BITS",
    "accent": "#1d4ed8",
    "name": "BITS Pilani - Birla Institute of Technology",
    "institutionType": "Private / Deemed University",
    "category": "Engineering",
    "established": 2001,
    "affiliation": "AICTE & UGC",
    "accreditation": "NAAC A++",
    "campusArea": "225 Acres",
    "totalStudents": "5,600+",
    "totalStudentsNum": 5600,
    "totalFaculty": "329+",
    "totalFacultyNum": 329,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 7,46,667 / year",
    "placementRate": 90,
    "avgCtcLpa": 27.6,
    "highestCtcLpa": 64.9,
    "roiMultiple": 1.2,
    "location": "Pilani, Rajasthan",
    "country": "India",
    "city": "Pilani",
    "district": "Pilani Urban",
    "state": "Rajasthan",
    "address": "Academic Block & Institutional Campus Road, Pilani, Rajasthan",
    "pinCode": "122310",
    "mapsUrl": "https://maps.google.com/?q=BITS%20Pilani%20-%20Birla%20Institute%20of%20Technology%2C%20Pilani%2C%20Rajasthan",
    "website": "https://www.bits.edu.in",
    "email": "admissions@bits.edu.in",
    "phone": "+91 11 2659 1170",
    "altPhone": "+91 98110 20290",
    "rating": "9.1/10",
    "ratingScore": 9.1,
    "ratingOutOf5": 4.5,
    "reviewCount": 610,
    "program": "BE/B.Tech",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 22.40 L Total Fees",
    "feeLakhs": 22.4,
    "image": "./images/loc/jaipur.webp",
    "gallery": [
      "./images/loc/jaipur.webp",
      "./images/courses/btech.jpg",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "bits-course-1",
        "name": "B.Tech CSE",
        "subtitle": "AI & Systems",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Lab-intensive systems engineering, cloud scale, and machine learning curriculum.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 4,76,000",
        "totalFee": "₹ 19.04 L",
        "eligibility": "10+2 PCM + JEE Main / Adv."
      },
      {
        "id": "bits-course-2",
        "name": "B.Tech Electronics",
        "subtitle": "VLSI & Embedded",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Chip architecture, robotics, and communication signal systems engineering.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 4,99,750",
        "totalFee": "₹ 19.99 L",
        "eligibility": "10+2 PCM + National Entrance"
      },
      {
        "id": "bits-course-3",
        "name": "M.Tech Data & AI",
        "subtitle": "Postgraduate Labs",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Research-backed graduate specialization in deep learning and distributed systems.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 12,32,000",
        "totalFee": "₹ 24.64 L",
        "eligibility": "B.Tech + GATE Score"
      },
      {
        "id": "bits-course-4",
        "name": "M.Tech Engineering",
        "subtitle": "Executive Hybrid",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Applied postgraduate engineering designed for R&D and technology leads.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 12,88,000",
        "totalFee": "₹ 25.76 L",
        "eligibility": "B.E/B.Tech + 2 Yrs Experience"
      },
      {
        "id": "bits-course-5",
        "name": "Ph.D. Engineering",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Full-time funded doctoral fellowship across autonomous labs and patent incubation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 3,02,500",
        "totalFee": "₹ 12.10 L",
        "eligibility": "M.Tech / B.Tech (CGPA 8.0+) + Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 41,
        "ctc": 32.6
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 36.4
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 30.9
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 25.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "B.Tech CSE · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at BITS combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Pilani."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "M.Tech Data & AI · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Pilani. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "B.Tech Electronics · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is BITS Pilani - Birla Institute of Technology recognized by AICTE & UGC and NAAC?",
        "a": "Yes, BITS Pilani - Birla Institute of Technology (BITS) holds NAAC A++ accreditation and recognized AICTE & UGC approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 7,46,667 / year (flagship BE/B.Tech fee: ₹ 22.40 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at BITS Pilani?",
        "a": "In recent placement drives, BITS achieved a 90% placement rate with an average package of ₹ 27.6 LPA and a highest package reaching ₹ 64.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 225-acre Pilani campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "BITS Pilani - Birla Institute of Technology, established in 2001 in Pilani, Rajasthan, is a premier private / deemed university recognized with NAAC A++ accreditation and AICTE & UGC approvals. Offering flagship UG, PG, and Doctoral programs in BE/B.Tech across a 225-acre smart campus with 329+ dedicated faculty and 5,600+ learners, the institution consistently achieves a 90% placement record with strong industry partnerships."
  },
  {
    "id": 11,
    "slug": "vit",
    "stream": "Engineering",
    "initials": "VIT",
    "accent": "#1e40af",
    "name": "VIT Vellore - Vellore Institute of Technology",
    "institutionType": "Private / Deemed University",
    "category": "Engineering",
    "established": 2004,
    "affiliation": "AICTE & UGC",
    "accreditation": "NAAC A+",
    "campusArea": "244 Acres",
    "totalStudents": "5,940+",
    "totalStudentsNum": 5940,
    "totalFaculty": "330+",
    "totalFacultyNum": 330,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 2,60,000 / year",
    "placementRate": 93,
    "avgCtcLpa": 10.6,
    "highestCtcLpa": 24.9,
    "roiMultiple": 1.4,
    "location": "Vellore, Tamil Nadu",
    "country": "India",
    "city": "Vellore",
    "district": "Vellore Urban",
    "state": "Tamil Nadu",
    "address": "Academic Block & Institutional Campus Road, Vellore, Tamil Nadu",
    "pinCode": "632014",
    "mapsUrl": "https://maps.google.com/?q=VIT%20Vellore%20-%20Vellore%20Institute%20of%20Technology%2C%20Vellore%2C%20Tamil%20Nadu",
    "website": "https://www.vit.edu.in",
    "email": "admissions@vit.edu.in",
    "phone": "+91 11 2659 1187",
    "altPhone": "+91 98110 20319",
    "rating": "8.8/10",
    "ratingScore": 8.8,
    "ratingOutOf5": 4.4,
    "reviewCount": 647,
    "program": "BE/B.Tech",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 7.80 L Total Fees",
    "feeLakhs": 7.8,
    "image": "./images/loc/chennai.webp",
    "gallery": [
      "./images/loc/chennai.webp",
      "./images/courses/btech.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "vit-course-1",
        "name": "B.Tech CSE",
        "subtitle": "AI & Systems",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Lab-intensive systems engineering, cloud scale, and machine learning curriculum.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 1,65,750",
        "totalFee": "₹ 6.63 L",
        "eligibility": "10+2 PCM + JEE Main / Adv."
      },
      {
        "id": "vit-course-2",
        "name": "B.Tech Electronics",
        "subtitle": "VLSI & Embedded",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Chip architecture, robotics, and communication signal systems engineering.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,74,000",
        "totalFee": "₹ 6.96 L",
        "eligibility": "10+2 PCM + National Entrance"
      },
      {
        "id": "vit-course-3",
        "name": "M.Tech Data & AI",
        "subtitle": "Postgraduate Labs",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Research-backed graduate specialization in deep learning and distributed systems.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 4,29,000",
        "totalFee": "₹ 8.58 L",
        "eligibility": "B.Tech + GATE Score"
      },
      {
        "id": "vit-course-4",
        "name": "M.Tech Engineering",
        "subtitle": "Executive Hybrid",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A+",
        "desc": "Applied postgraduate engineering designed for R&D and technology leads.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 4,48,500",
        "totalFee": "₹ 8.97 L",
        "eligibility": "B.E/B.Tech + 2 Yrs Experience"
      },
      {
        "id": "vit-course-5",
        "name": "Ph.D. Engineering",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Full-time funded doctoral fellowship across autonomous labs and patent incubation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,05,250",
        "totalFee": "₹ 4.21 L",
        "eligibility": "M.Tech / B.Tech (CGPA 8.0+) + Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 42,
        "ctc": 12.5
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 14
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 11.9
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 10
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "B.Tech CSE · Batch 2025",
        "rating": 4.6,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at VIT combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Vellore."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "M.Tech Data & AI · Alumni 2024",
        "rating": 4.3,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Vellore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.4,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "B.Tech Electronics · Batch 2024",
        "rating": 4.5,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.4,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.6,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is VIT Vellore - Vellore Institute of Technology recognized by AICTE & UGC and NAAC?",
        "a": "Yes, VIT Vellore - Vellore Institute of Technology (VIT) holds NAAC A+ accreditation and recognized AICTE & UGC approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,60,000 / year (flagship BE/B.Tech fee: ₹ 7.80 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at VIT Vellore?",
        "a": "In recent placement drives, VIT achieved a 93% placement rate with an average package of ₹ 10.6 LPA and a highest package reaching ₹ 24.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 244-acre Vellore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "VIT Vellore - Vellore Institute of Technology, established in 2004 in Vellore, Tamil Nadu, is a premier private / deemed university recognized with NAAC A+ accreditation and AICTE & UGC approvals. Offering flagship UG, PG, and Doctoral programs in BE/B.Tech across a 244-acre smart campus with 330+ dedicated faculty and 5,940+ learners, the institution consistently achieves a 93% placement record with strong industry partnerships."
  },
  {
    "id": 12,
    "slug": "uu",
    "stream": "Engineering",
    "initials": "UU",
    "accent": "#9f1c33",
    "name": "Uttaranchal University",
    "institutionType": "Private / Deemed University",
    "category": "Engineering",
    "established": 2007,
    "affiliation": "AICTE & UGC",
    "accreditation": "NAAC A++",
    "campusArea": "263 Acres",
    "totalStudents": "6,280+",
    "totalStudentsNum": 6280,
    "totalFaculty": "483+",
    "totalFacultyNum": 483,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 2,13,333 / year",
    "placementRate": 96,
    "avgCtcLpa": 11.6,
    "highestCtcLpa": 27.3,
    "roiMultiple": 1.8,
    "location": "Dehradun, Uttarakhand",
    "country": "India",
    "city": "Dehradun",
    "district": "Dehradun Urban",
    "state": "Uttarakhand",
    "address": "Academic Block & Institutional Campus Road, Dehradun, Uttarakhand",
    "pinCode": "248001",
    "mapsUrl": "https://maps.google.com/?q=Uttaranchal%20University%2C%20Dehradun%2C%20Uttarakhand",
    "website": "https://www.uu.edu.in",
    "email": "admissions@uu.edu.in",
    "phone": "+91 11 2659 1204",
    "altPhone": "+91 98110 20348",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 684,
    "program": "B.Tech CSE",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 6.40 L Total Fees",
    "feeLakhs": 6.4,
    "image": "./images/loc/dehradoon.webp",
    "gallery": [
      "./images/loc/dehradoon.webp",
      "./images/courses/btech.jpg",
      "./images/courses/mba.jpg",
      "./images/courses/datascience.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "uu-course-1",
        "name": "B.Tech CSE",
        "subtitle": "AI & Systems",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Lab-intensive systems engineering, cloud scale, and machine learning curriculum.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 1,36,000",
        "totalFee": "₹ 5.44 L",
        "eligibility": "10+2 PCM + JEE Main / Adv."
      },
      {
        "id": "uu-course-2",
        "name": "B.Tech Electronics",
        "subtitle": "VLSI & Embedded",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Chip architecture, robotics, and communication signal systems engineering.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,42,750",
        "totalFee": "₹ 5.71 L",
        "eligibility": "10+2 PCM + National Entrance"
      },
      {
        "id": "uu-course-3",
        "name": "M.Tech Data & AI",
        "subtitle": "Postgraduate Labs",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Research-backed graduate specialization in deep learning and distributed systems.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 3,52,000",
        "totalFee": "₹ 7.04 L",
        "eligibility": "B.Tech + GATE Score"
      },
      {
        "id": "uu-course-4",
        "name": "M.Tech Engineering",
        "subtitle": "Executive Hybrid",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Applied postgraduate engineering designed for R&D and technology leads.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 3,68,000",
        "totalFee": "₹ 7.36 L",
        "eligibility": "B.E/B.Tech + 2 Yrs Experience"
      },
      {
        "id": "uu-course-5",
        "name": "Ph.D. Engineering",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Full-time funded doctoral fellowship across autonomous labs and patent incubation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 86,500",
        "totalFee": "₹ 3.46 L",
        "eligibility": "M.Tech / B.Tech (CGPA 8.0+) + Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 43,
        "ctc": 13.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 15.3
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 13
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 10.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "B.Tech CSE · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at UU combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Dehradun."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "M.Tech Data & AI · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Dehradun. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "B.Tech Electronics · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Uttaranchal University recognized by AICTE & UGC and NAAC?",
        "a": "Yes, Uttaranchal University (UU) holds NAAC A++ accreditation and recognized AICTE & UGC approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,13,333 / year (flagship B.Tech CSE fee: ₹ 6.40 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at UU Dehradun?",
        "a": "In recent placement drives, UU achieved a 96% placement rate with an average package of ₹ 11.6 LPA and a highest package reaching ₹ 27.3 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 263-acre Dehradun campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Uttaranchal University, established in 2007 in Dehradun, Uttarakhand, is a premier private / deemed university recognized with NAAC A++ accreditation and AICTE & UGC approvals. Offering flagship UG, PG, and Doctoral programs in B.Tech CSE across a 263-acre smart campus with 483+ dedicated faculty and 6,280+ learners, the institution consistently achieves a 96% placement record with strong industry partnerships."
  },
  {
    "id": 13,
    "slug": "aiims",
    "stream": "Medical",
    "initials": "AIIMS",
    "accent": "#1d4ed8",
    "name": "AIIMS - All India Institute of Medical Sciences",
    "institutionType": "Public / Autonomous Institute",
    "category": "Medical",
    "established": 1955,
    "affiliation": "NMC & INI Verified",
    "accreditation": "NAAC A++ & IoE",
    "campusArea": "282 Acres",
    "totalStudents": "6,620+",
    "totalStudentsNum": 6620,
    "totalFaculty": "473+",
    "totalFacultyNum": 473,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 5,42,66,667 / year",
    "placementRate": 86,
    "avgCtcLpa": 33.7,
    "highestCtcLpa": 79.2,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=AIIMS%20-%20All%20India%20Institute%20of%20Medical%20Sciences%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.aiims.edu.in",
    "email": "admissions@aiims.edu.in",
    "phone": "+91 11 2659 1221",
    "altPhone": "+91 98110 20377",
    "rating": "9.6/10",
    "ratingScore": 9.6,
    "ratingOutOf5": 4.8,
    "reviewCount": 721,
    "program": "MBBS",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1,628 Total Fees",
    "feeLakhs": 1628,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/pgdm.jpg",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "aiims-course-1",
        "name": "MBBS",
        "subtitle": "Clinical Medicine",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Hospital-integrated clinical training covering surgery, medicine, and rotatory internship.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 2,51,60,000",
        "totalFee": "₹ 1383.80 L",
        "eligibility": "10+2 PCB + NEET-UG"
      },
      {
        "id": "aiims-course-2",
        "name": "B.Sc Nursing",
        "subtitle": "Critical Care",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Evidence-based clinical nursing, patient diagnostics, and hospital ward rotations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 3,63,24,750",
        "totalFee": "₹ 1452.99 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "aiims-course-3",
        "name": "MD / MS",
        "subtitle": "Clinical Residency",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Postgraduate medical & surgical residency across accredited teaching hospitals.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 5,96,93,333",
        "totalFee": "₹ 1790.80 L",
        "eligibility": "MBBS + NEET-PG / INI-CET"
      },
      {
        "id": "aiims-course-4",
        "name": "MPH Public Health",
        "subtitle": "Epidemiology",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Healthcare policy, biostatistics, and global disease surveillance mastery.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 9,36,10,000",
        "totalFee": "₹ 1872.20 L",
        "eligibility": "Medical / Life Sciences Degree"
      },
      {
        "id": "aiims-course-5",
        "name": "DM / Ph.D. Med",
        "subtitle": "Super-Specialty",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Doctoral & super-specialty clinical research in translational biomedical sciences.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 2,93,04,000",
        "totalFee": "₹ 879.12 L",
        "eligibility": "MD/MS or M.Sc Medical"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 44,
        "ctc": 39.8
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 44.5
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 37.7
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 31.7
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "MBBS · Batch 2025",
        "rating": 5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at AIIMS combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "MD / MS · Alumni 2024",
        "rating": 4.7,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.8,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "B.Sc Nursing · Batch 2024",
        "rating": 4.9,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.8,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is AIIMS - All India Institute of Medical Sciences recognized by NMC & INI Verified and NAAC?",
        "a": "Yes, AIIMS - All India Institute of Medical Sciences (AIIMS) holds NAAC A++ & IoE accreditation and recognized NMC & INI Verified approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 5,42,66,667 / year (flagship MBBS fee: ₹ 1,628 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at AIIMS New Delhi?",
        "a": "In recent placement drives, AIIMS achieved a 86% placement rate with an average package of ₹ 33.7 LPA and a highest package reaching ₹ 79.2 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 282-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "AIIMS - All India Institute of Medical Sciences, established in 1955 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ & IoE accreditation and NMC & INI Verified approvals. Offering flagship UG, PG, and Doctoral programs in MBBS across a 282-acre smart campus with 473+ dedicated faculty and 6,620+ learners, the institution consistently achieves a 86% placement record with strong industry partnerships."
  },
  {
    "id": 14,
    "slug": "cmc",
    "stream": "Medical",
    "initials": "CMC",
    "accent": "#1e3a8a",
    "name": "CMC Vellore - Christian Medical College",
    "institutionType": "Private / Deemed University",
    "category": "Medical",
    "established": 2013,
    "affiliation": "NMC & INI Verified",
    "accreditation": "NAAC A++",
    "campusArea": "301 Acres",
    "totalStudents": "6,960+",
    "totalStudentsNum": 6960,
    "totalFaculty": "464+",
    "totalFacultyNum": 464,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 88,333 / year",
    "placementRate": 89,
    "avgCtcLpa": 13.6,
    "highestCtcLpa": 32,
    "roiMultiple": 5.1,
    "location": "Vellore, Tamil Nadu",
    "country": "India",
    "city": "Vellore",
    "district": "Vellore Urban",
    "state": "Tamil Nadu",
    "address": "Academic Block & Institutional Campus Road, Vellore, Tamil Nadu",
    "pinCode": "632014",
    "mapsUrl": "https://maps.google.com/?q=CMC%20Vellore%20-%20Christian%20Medical%20College%2C%20Vellore%2C%20Tamil%20Nadu",
    "website": "https://www.cmc.edu.in",
    "email": "admissions@cmc.edu.in",
    "phone": "+91 11 2659 1238",
    "altPhone": "+91 98110 20406",
    "rating": "9.2/10",
    "ratingScore": 9.2,
    "ratingOutOf5": 4.6,
    "reviewCount": 758,
    "program": "MBBS",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 2.65 L Total Fees",
    "feeLakhs": 2.65,
    "image": "./images/loc/chennai.webp",
    "gallery": [
      "./images/loc/chennai.webp",
      "./images/courses/pgdm.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "cmc-course-1",
        "name": "MBBS",
        "subtitle": "Clinical Medicine",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Hospital-integrated clinical training covering surgery, medicine, and rotatory internship.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 40,909",
        "totalFee": "₹ 2.25 L",
        "eligibility": "10+2 PCB + NEET-UG"
      },
      {
        "id": "cmc-course-2",
        "name": "B.Sc Nursing",
        "subtitle": "Critical Care",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Evidence-based clinical nursing, patient diagnostics, and hospital ward rotations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 59,250",
        "totalFee": "₹ 2.37 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "cmc-course-3",
        "name": "MD / MS",
        "subtitle": "Clinical Residency",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Postgraduate medical & surgical residency across accredited teaching hospitals.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 97,333",
        "totalFee": "₹ 2.92 L",
        "eligibility": "MBBS + NEET-PG / INI-CET"
      },
      {
        "id": "cmc-course-4",
        "name": "MPH Public Health",
        "subtitle": "Epidemiology",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Healthcare policy, biostatistics, and global disease surveillance mastery.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,52,500",
        "totalFee": "₹ 3.05 L",
        "eligibility": "Medical / Life Sciences Degree"
      },
      {
        "id": "cmc-course-5",
        "name": "DM / Ph.D. Med",
        "subtitle": "Super-Specialty",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral & super-specialty clinical research in translational biomedical sciences.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 47,667",
        "totalFee": "₹ 1.43 L",
        "eligibility": "MD/MS or M.Sc Medical"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 38,
        "ctc": 16
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 18
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 15.2
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 12.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "MBBS · Batch 2025",
        "rating": 4.8,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at CMC combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Vellore."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "MD / MS · Alumni 2024",
        "rating": 4.5,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Vellore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.6,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "B.Sc Nursing · Batch 2024",
        "rating": 4.7,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.6,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.8,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is CMC Vellore - Christian Medical College recognized by NMC & INI Verified and NAAC?",
        "a": "Yes, CMC Vellore - Christian Medical College (CMC) holds NAAC A++ accreditation and recognized NMC & INI Verified approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 88,333 / year (flagship MBBS fee: ₹ 2.65 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at CMC Vellore?",
        "a": "In recent placement drives, CMC achieved a 89% placement rate with an average package of ₹ 13.6 LPA and a highest package reaching ₹ 32 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 301-acre Vellore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "CMC Vellore - Christian Medical College, established in 2013 in Vellore, Tamil Nadu, is a premier private / deemed university recognized with NAAC A++ accreditation and NMC & INI Verified approvals. Offering flagship UG, PG, and Doctoral programs in MBBS across a 301-acre smart campus with 464+ dedicated faculty and 6,960+ learners, the institution consistently achieves a 89% placement record with strong industry partnerships."
  },
  {
    "id": 15,
    "slug": "jipmer",
    "stream": "Medical",
    "initials": "JIPMER",
    "accent": "#0f766e",
    "name": "JIPMER - Jawaharlal Institute of Postgraduate Medical",
    "institutionType": "Public / Autonomous Institute",
    "category": "Medical",
    "established": 1969,
    "affiliation": "NMC & INI Verified",
    "accreditation": "NAAC A+",
    "campusArea": "320 Acres",
    "totalStudents": "7,300+",
    "totalStudentsNum": 7300,
    "totalFaculty": "456+",
    "totalFacultyNum": 456,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 1,40,00,00,000 / year",
    "placementRate": 92,
    "avgCtcLpa": 27.6,
    "highestCtcLpa": 64.9,
    "roiMultiple": 0,
    "location": "Puducherry",
    "country": "India",
    "city": "Puducherry",
    "district": "Puducherry Urban",
    "state": "India",
    "address": "Academic Block & Institutional Campus Road, Puducherry, India",
    "pinCode": "605006",
    "mapsUrl": "https://maps.google.com/?q=JIPMER%20-%20Jawaharlal%20Institute%20of%20Postgraduate%20Medical%2C%20Puducherry",
    "website": "https://www.jipmer.edu.in",
    "email": "admissions@jipmer.edu.in",
    "phone": "+91 11 2659 1255",
    "altPhone": "+91 98110 20435",
    "rating": "9.1/10",
    "ratingScore": 9.1,
    "ratingOutOf5": 4.5,
    "reviewCount": 795,
    "program": "MBBS",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 42,000 Total Fees",
    "feeLakhs": 42000,
    "image": "./images/courses/pgdm.jpg",
    "gallery": [
      "./images/courses/pgdm.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "jipmer-course-1",
        "name": "MBBS",
        "subtitle": "Clinical Medicine",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Hospital-integrated clinical training covering surgery, medicine, and rotatory internship.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 64,90,90,909",
        "totalFee": "₹ 35700.00 L",
        "eligibility": "10+2 PCB + NEET-UG"
      },
      {
        "id": "jipmer-course-2",
        "name": "B.Sc Nursing",
        "subtitle": "Critical Care",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Evidence-based clinical nursing, patient diagnostics, and hospital ward rotations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 93,71,25,000",
        "totalFee": "₹ 37485.00 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "jipmer-course-3",
        "name": "MD / MS",
        "subtitle": "Clinical Residency",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Postgraduate medical & surgical residency across accredited teaching hospitals.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 1,54,00,00,000",
        "totalFee": "₹ 46200.00 L",
        "eligibility": "MBBS + NEET-PG / INI-CET"
      },
      {
        "id": "jipmer-course-4",
        "name": "MPH Public Health",
        "subtitle": "Epidemiology",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A+",
        "desc": "Healthcare policy, biostatistics, and global disease surveillance mastery.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 2,41,50,00,000",
        "totalFee": "₹ 48300.00 L",
        "eligibility": "Medical / Life Sciences Degree"
      },
      {
        "id": "jipmer-course-5",
        "name": "DM / Ph.D. Med",
        "subtitle": "Super-Specialty",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral & super-specialty clinical research in translational biomedical sciences.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 75,60,00,000",
        "totalFee": "₹ 22680.00 L",
        "eligibility": "MD/MS or M.Sc Medical"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 39,
        "ctc": 32.6
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 36.4
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 30.9
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 25.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "MBBS · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at JIPMER combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Puducherry."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "MD / MS · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Puducherry. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "B.Sc Nursing · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is JIPMER - Jawaharlal Institute of Postgraduate Medical recognized by NMC & INI Verified and NAAC?",
        "a": "Yes, JIPMER - Jawaharlal Institute of Postgraduate Medical (JIPMER) holds NAAC A+ accreditation and recognized NMC & INI Verified approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 1,40,00,00,000 / year (flagship MBBS fee: ₹ 42,000 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at JIPMER Puducherry?",
        "a": "In recent placement drives, JIPMER achieved a 92% placement rate with an average package of ₹ 27.6 LPA and a highest package reaching ₹ 64.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 320-acre Puducherry campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "JIPMER - Jawaharlal Institute of Postgraduate Medical, established in 1969 in Puducherry, is a premier public / autonomous institute recognized with NAAC A+ accreditation and NMC & INI Verified approvals. Offering flagship UG, PG, and Doctoral programs in MBBS across a 320-acre smart campus with 456+ dedicated faculty and 7,300+ learners, the institution consistently achieves a 92% placement record with strong industry partnerships."
  },
  {
    "id": 16,
    "slug": "kmc",
    "stream": "Medical",
    "initials": "KMC",
    "accent": "#b91c1c",
    "name": "Kasturba Medical College [KMC]",
    "institutionType": "Private / Deemed University",
    "category": "Medical",
    "established": 1995,
    "affiliation": "NMC & INI Verified",
    "accreditation": "NAAC A++",
    "campusArea": "49 Acres",
    "totalStudents": "7,640+",
    "totalStudentsNum": 7640,
    "totalFaculty": "449+",
    "totalFacultyNum": 449,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 23,63,333 / year",
    "placementRate": 95,
    "avgCtcLpa": 28.6,
    "highestCtcLpa": 67.2,
    "roiMultiple": 0.4,
    "location": "Manipal, Karnataka",
    "country": "India",
    "city": "Manipal",
    "district": "Manipal Urban",
    "state": "Karnataka",
    "address": "Academic Block & Institutional Campus Road, Manipal, Karnataka",
    "pinCode": "576104",
    "mapsUrl": "https://maps.google.com/?q=Kasturba%20Medical%20College%20%5BKMC%5D%2C%20Manipal%2C%20Karnataka",
    "website": "https://www.kmc.edu.in",
    "email": "admissions@kmc.edu.in",
    "phone": "+91 11 2659 1272",
    "altPhone": "+91 98110 20464",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 832,
    "program": "MBBS",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 70.90 L Total Fees",
    "feeLakhs": 70.9,
    "image": "./images/courses/pgdm.jpg",
    "gallery": [
      "./images/courses/pgdm.jpg",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "kmc-course-1",
        "name": "MBBS",
        "subtitle": "Clinical Medicine",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Hospital-integrated clinical training covering surgery, medicine, and rotatory internship.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 10,95,818",
        "totalFee": "₹ 60.27 L",
        "eligibility": "10+2 PCB + NEET-UG"
      },
      {
        "id": "kmc-course-2",
        "name": "B.Sc Nursing",
        "subtitle": "Critical Care",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Evidence-based clinical nursing, patient diagnostics, and hospital ward rotations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 15,82,000",
        "totalFee": "₹ 63.28 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "kmc-course-3",
        "name": "MD / MS",
        "subtitle": "Clinical Residency",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Postgraduate medical & surgical residency across accredited teaching hospitals.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 25,99,667",
        "totalFee": "₹ 77.99 L",
        "eligibility": "MBBS + NEET-PG / INI-CET"
      },
      {
        "id": "kmc-course-4",
        "name": "MPH Public Health",
        "subtitle": "Epidemiology",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Healthcare policy, biostatistics, and global disease surveillance mastery.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 40,76,500",
        "totalFee": "₹ 81.53 L",
        "eligibility": "Medical / Life Sciences Degree"
      },
      {
        "id": "kmc-course-5",
        "name": "DM / Ph.D. Med",
        "subtitle": "Super-Specialty",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral & super-specialty clinical research in translational biomedical sciences.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 12,76,333",
        "totalFee": "₹ 38.29 L",
        "eligibility": "MD/MS or M.Sc Medical"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 40,
        "ctc": 33.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 37.8
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 32
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 26.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "MBBS · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at KMC combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Manipal."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "MD / MS · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Manipal. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "B.Sc Nursing · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Kasturba Medical College [KMC] recognized by NMC & INI Verified and NAAC?",
        "a": "Yes, Kasturba Medical College [KMC] (KMC) holds NAAC A++ accreditation and recognized NMC & INI Verified approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 23,63,333 / year (flagship MBBS fee: ₹ 70.90 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at KMC Manipal?",
        "a": "In recent placement drives, KMC achieved a 95% placement rate with an average package of ₹ 28.6 LPA and a highest package reaching ₹ 67.2 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 49-acre Manipal campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Kasturba Medical College [KMC], established in 1995 in Manipal, Karnataka, is a premier private / deemed university recognized with NAAC A++ accreditation and NMC & INI Verified approvals. Offering flagship UG, PG, and Doctoral programs in MBBS across a 49-acre smart campus with 449+ dedicated faculty and 7,640+ learners, the institution consistently achieves a 95% placement record with strong industry partnerships."
  },
  {
    "id": 17,
    "slug": "mamc",
    "stream": "Medical",
    "initials": "MAMC",
    "accent": "#111111",
    "name": "Maulana Azad Medical College [MAMC]",
    "institutionType": "Private / Deemed University",
    "category": "Medical",
    "established": 1998,
    "affiliation": "NMC & INI Verified",
    "accreditation": "NAAC A+",
    "campusArea": "68 Acres",
    "totalStudents": "7,980+",
    "totalStudentsNum": 7980,
    "totalFaculty": "443+",
    "totalFacultyNum": 443,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 51,50,00,000 / year",
    "placementRate": 98,
    "avgCtcLpa": 29.6,
    "highestCtcLpa": 69.6,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Maulana%20Azad%20Medical%20College%20%5BMAMC%5D%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.mamc.edu.in",
    "email": "admissions@mamc.edu.in",
    "phone": "+91 11 2659 1289",
    "altPhone": "+91 98110 20493",
    "rating": "9.0/10",
    "ratingScore": 9,
    "ratingOutOf5": 4.5,
    "reviewCount": 869,
    "program": "MBBS",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 15,450 Total Fees",
    "feeLakhs": 15450,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/pgdm.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "mamc-course-1",
        "name": "MBBS",
        "subtitle": "Clinical Medicine",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Hospital-integrated clinical training covering surgery, medicine, and rotatory internship.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 23,87,72,727",
        "totalFee": "₹ 13132.50 L",
        "eligibility": "10+2 PCB + NEET-UG"
      },
      {
        "id": "mamc-course-2",
        "name": "B.Sc Nursing",
        "subtitle": "Critical Care",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Evidence-based clinical nursing, patient diagnostics, and hospital ward rotations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 34,47,28,250",
        "totalFee": "₹ 13789.13 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "mamc-course-3",
        "name": "MD / MS",
        "subtitle": "Clinical Residency",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Postgraduate medical & surgical residency across accredited teaching hospitals.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 56,65,00,000",
        "totalFee": "₹ 16995.00 L",
        "eligibility": "MBBS + NEET-PG / INI-CET"
      },
      {
        "id": "mamc-course-4",
        "name": "MPH Public Health",
        "subtitle": "Epidemiology",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A+",
        "desc": "Healthcare policy, biostatistics, and global disease surveillance mastery.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 88,83,75,000",
        "totalFee": "₹ 17767.50 L",
        "eligibility": "Medical / Life Sciences Degree"
      },
      {
        "id": "mamc-course-5",
        "name": "DM / Ph.D. Med",
        "subtitle": "Super-Specialty",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral & super-specialty clinical research in translational biomedical sciences.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 27,81,00,000",
        "totalFee": "₹ 8343.00 L",
        "eligibility": "MD/MS or M.Sc Medical"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 41,
        "ctc": 34.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 39.1
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 33.2
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 27.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "MBBS · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at MAMC combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "MD / MS · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "B.Sc Nursing · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Maulana Azad Medical College [MAMC] recognized by NMC & INI Verified and NAAC?",
        "a": "Yes, Maulana Azad Medical College [MAMC] (MAMC) holds NAAC A+ accreditation and recognized NMC & INI Verified approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 51,50,00,000 / year (flagship MBBS fee: ₹ 15,450 Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at MAMC New Delhi?",
        "a": "In recent placement drives, MAMC achieved a 98% placement rate with an average package of ₹ 29.6 LPA and a highest package reaching ₹ 69.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 68-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Maulana Azad Medical College [MAMC], established in 1998 in New Delhi, Delhi NCR, is a premier private / deemed university recognized with NAAC A+ accreditation and NMC & INI Verified approvals. Offering flagship UG, PG, and Doctoral programs in MBBS across a 68-acre smart campus with 443+ dedicated faculty and 7,980+ learners, the institution consistently achieves a 98% placement record with strong industry partnerships."
  },
  {
    "id": 18,
    "slug": "kgmu",
    "stream": "Medical",
    "initials": "KGMU",
    "accent": "#991b1b",
    "name": "King George's Medical University [KGMU]",
    "institutionType": "Private / Deemed University",
    "category": "Medical",
    "established": 2001,
    "affiliation": "NMC & INI Verified",
    "accreditation": "NAAC A++",
    "campusArea": "87 Acres",
    "totalStudents": "8,320+",
    "totalStudentsNum": 8320,
    "totalFaculty": "640+",
    "totalFacultyNum": 640,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 82,000 / year",
    "placementRate": 88,
    "avgCtcLpa": 12.6,
    "highestCtcLpa": 29.6,
    "roiMultiple": 5.1,
    "location": "Lucknow, Uttar Pradesh",
    "country": "India",
    "city": "Lucknow",
    "district": "Lucknow Urban",
    "state": "Uttar Pradesh",
    "address": "Academic Block & Institutional Campus Road, Lucknow, Uttar Pradesh",
    "pinCode": "226003",
    "mapsUrl": "https://maps.google.com/?q=King%20George's%20Medical%20University%20%5BKGMU%5D%2C%20Lucknow%2C%20Uttar%20Pradesh",
    "website": "https://www.kgmu.edu.in",
    "email": "admissions@kgmu.edu.in",
    "phone": "+91 11 2659 1306",
    "altPhone": "+91 98110 20522",
    "rating": "8.8/10",
    "ratingScore": 8.8,
    "ratingOutOf5": 4.4,
    "reviewCount": 906,
    "program": "MBBS",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 2.46 L Total Fees",
    "feeLakhs": 2.46,
    "image": "./images/loc/luckhnow.webp",
    "gallery": [
      "./images/loc/luckhnow.webp",
      "./images/courses/pgdm.jpg",
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "kgmu-course-1",
        "name": "MBBS",
        "subtitle": "Clinical Medicine",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "5.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Hospital-integrated clinical training covering surgery, medicine, and rotatory internship.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 38,000",
        "totalFee": "₹ 2.09 L",
        "eligibility": "10+2 PCB + NEET-UG"
      },
      {
        "id": "kgmu-course-2",
        "name": "B.Sc Nursing",
        "subtitle": "Critical Care",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Evidence-based clinical nursing, patient diagnostics, and hospital ward rotations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 55,000",
        "totalFee": "₹ 2.20 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "kgmu-course-3",
        "name": "MD / MS",
        "subtitle": "Clinical Residency",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Postgraduate medical & surgical residency across accredited teaching hospitals.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 90,333",
        "totalFee": "₹ 2.71 L",
        "eligibility": "MBBS + NEET-PG / INI-CET"
      },
      {
        "id": "kgmu-course-4",
        "name": "MPH Public Health",
        "subtitle": "Epidemiology",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Healthcare policy, biostatistics, and global disease surveillance mastery.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,41,500",
        "totalFee": "₹ 2.83 L",
        "eligibility": "Medical / Life Sciences Degree"
      },
      {
        "id": "kgmu-course-5",
        "name": "DM / Ph.D. Med",
        "subtitle": "Super-Specialty",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral & super-specialty clinical research in translational biomedical sciences.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 44,333",
        "totalFee": "₹ 1.33 L",
        "eligibility": "MD/MS or M.Sc Medical"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 42,
        "ctc": 14.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 16.6
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 14.1
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 11.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "MBBS · Batch 2025",
        "rating": 4.6,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at KGMU combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Lucknow."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "MD / MS · Alumni 2024",
        "rating": 4.3,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Lucknow. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.4,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "B.Sc Nursing · Batch 2024",
        "rating": 4.5,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.4,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.6,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is King George's Medical University [KGMU] recognized by NMC & INI Verified and NAAC?",
        "a": "Yes, King George's Medical University [KGMU] (KGMU) holds NAAC A++ accreditation and recognized NMC & INI Verified approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 82,000 / year (flagship MBBS fee: ₹ 2.46 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at KGMU Lucknow?",
        "a": "In recent placement drives, KGMU achieved a 88% placement rate with an average package of ₹ 12.6 LPA and a highest package reaching ₹ 29.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 87-acre Lucknow campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "King George's Medical University [KGMU], established in 2001 in Lucknow, Uttar Pradesh, is a premier private / deemed university recognized with NAAC A++ accreditation and NMC & INI Verified approvals. Offering flagship UG, PG, and Doctoral programs in MBBS across a 87-acre smart campus with 640+ dedicated faculty and 8,320+ learners, the institution consistently achieves a 88% placement record with strong industry partnerships."
  },
  {
    "id": 19,
    "slug": "iisc",
    "stream": "Science",
    "initials": "IISc",
    "accent": "#111111",
    "name": "IISc - Indian Institute of Science",
    "institutionType": "Public / Autonomous Institute",
    "category": "Science",
    "established": 1997,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++ & IoE",
    "campusArea": "106 Acres",
    "totalStudents": "8,660+",
    "totalStudentsNum": 8660,
    "totalFaculty": "619+",
    "totalFacultyNum": 619,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 41,667 / year",
    "placementRate": 91,
    "avgCtcLpa": 16.7,
    "highestCtcLpa": 39.2,
    "roiMultiple": 13.4,
    "location": "Bangalore, Karnataka",
    "country": "India",
    "city": "Bangalore",
    "district": "Bangalore Urban",
    "state": "Karnataka",
    "address": "Academic Block & Institutional Campus Road, Bangalore, Karnataka",
    "pinCode": "560076",
    "mapsUrl": "https://maps.google.com/?q=IISc%20-%20Indian%20Institute%20of%20Science%2C%20Bangalore%2C%20Karnataka",
    "website": "https://www.iisc.edu.in",
    "email": "admissions@iisc.edu.in",
    "phone": "+91 11 2659 1323",
    "altPhone": "+91 98110 20551",
    "rating": "9.5/10",
    "ratingScore": 9.5,
    "ratingOutOf5": 4.8,
    "reviewCount": 943,
    "program": "B.Sc (Research)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.25 L Total Fees",
    "feeLakhs": 1.25,
    "image": "./images/loc/banglore.webp",
    "gallery": [
      "./images/loc/banglore.webp",
      "./images/courses/datascience.jpg",
      "./images/courses/btech.jpg",
      "./images/loc/delhi.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "iisc-course-1",
        "name": "B.Sc Honours",
        "subtitle": "Data & Physics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Quantitative undergraduate degree spanning computational modeling and lab science.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 35,333",
        "totalFee": "₹ 1.06 L",
        "eligibility": "10+2 Science 60%"
      },
      {
        "id": "iisc-course-2",
        "name": "B.Sc Data & AI",
        "subtitle": "Online Degree",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Flexible industry-aligned program in Python, statistics, and machine learning.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 37,333",
        "totalFee": "₹ 1.12 L",
        "eligibility": "10+2 Mathematics"
      },
      {
        "id": "iisc-course-3",
        "name": "M.Sc Applied Sci.",
        "subtitle": "Research Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Advanced analytics, genomics, and pure scientific experimentation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 69,000",
        "totalFee": "₹ 1.38 L",
        "eligibility": "B.Sc + CUET-PG / IIT JAM"
      },
      {
        "id": "iisc-course-4",
        "name": "Ph.D. Sciences",
        "subtitle": "Doctoral Fellow",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Doctoral fellowship investigating frontier physics, biosciences, and data theory.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 16,250",
        "totalFee": "₹ 65,000",
        "eligibility": "M.Sc + CSIR-NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 43,
        "ctc": 19.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 22
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 18.7
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 15.7
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "B.Sc Honours · Batch 2025",
        "rating": 5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at IISc combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Bangalore."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "M.Sc Applied Sci. · Alumni 2024",
        "rating": 4.7,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Bangalore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.8,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "B.Sc Data & AI · Batch 2024",
        "rating": 4.9,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.8,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is IISc - Indian Institute of Science recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, IISc - Indian Institute of Science (IISc) holds NAAC A++ & IoE accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 41,667 / year (flagship B.Sc (Research) fee: ₹ 1.25 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at IISc Bangalore?",
        "a": "In recent placement drives, IISc achieved a 91% placement rate with an average package of ₹ 16.7 LPA and a highest package reaching ₹ 39.2 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 106-acre Bangalore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "IISc - Indian Institute of Science, established in 1997 in Bangalore, Karnataka, is a premier public / autonomous institute recognized with NAAC A++ & IoE accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc (Research) across a 106-acre smart campus with 619+ dedicated faculty and 8,660+ learners, the institution consistently achieves a 91% placement record with strong industry partnerships."
  },
  {
    "id": 20,
    "slug": "hindu",
    "stream": "Science",
    "initials": "HINDU",
    "accent": "#1e3a8a",
    "name": "Hindu College, University of Delhi",
    "institutionType": "Public / Autonomous Institute",
    "category": "Science",
    "established": 1959,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "125 Acres",
    "totalStudents": "9,000+",
    "totalStudentsNum": 9000,
    "totalFaculty": "600+",
    "totalFacultyNum": 600,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 2,61,50,00,000 / year",
    "placementRate": 94,
    "avgCtcLpa": 27.6,
    "highestCtcLpa": 64.9,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Hindu%20College%2C%20University%20of%20Delhi%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.hindu.edu.in",
    "email": "admissions@hindu.edu.in",
    "phone": "+91 11 2659 1340",
    "altPhone": "+91 98110 20580",
    "rating": "9.1/10",
    "ratingScore": 9.1,
    "ratingOutOf5": 4.5,
    "reviewCount": 980,
    "program": "B.Sc (Hons)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 78,450 Total Fees",
    "feeLakhs": 78450,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "hindu-course-1",
        "name": "B.Sc Honours",
        "subtitle": "Data & Physics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Quantitative undergraduate degree spanning computational modeling and lab science.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 2,22,27,50,000",
        "totalFee": "₹ 66682.50 L",
        "eligibility": "10+2 Science 60%"
      },
      {
        "id": "hindu-course-2",
        "name": "B.Sc Data & AI",
        "subtitle": "Online Degree",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Flexible industry-aligned program in Python, statistics, and machine learning.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 2,33,38,87,667",
        "totalFee": "₹ 70016.63 L",
        "eligibility": "10+2 Mathematics"
      },
      {
        "id": "hindu-course-3",
        "name": "M.Sc Applied Sci.",
        "subtitle": "Research Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Advanced analytics, genomics, and pure scientific experimentation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 4,31,47,50,000",
        "totalFee": "₹ 86295.00 L",
        "eligibility": "B.Sc + CUET-PG / IIT JAM"
      },
      {
        "id": "hindu-course-4",
        "name": "Ph.D. Sciences",
        "subtitle": "Doctoral Fellow",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral fellowship investigating frontier physics, biosciences, and data theory.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 1,01,49,47,000",
        "totalFee": "₹ 40597.88 L",
        "eligibility": "M.Sc + CSIR-NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 44,
        "ctc": 32.6
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 36.4
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 30.9
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 25.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "B.Sc Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at HINDU combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "M.Sc Applied Sci. · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "B.Sc Data & AI · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Hindu College, University of Delhi recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Hindu College, University of Delhi (HINDU) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,61,50,00,000 / year (flagship B.Sc (Hons) fee: ₹ 78,450 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at HINDU New Delhi?",
        "a": "In recent placement drives, HINDU achieved a 94% placement rate with an average package of ₹ 27.6 LPA and a highest package reaching ₹ 64.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 125-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Hindu College, University of Delhi, established in 1959 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc (Hons) across a 125-acre smart campus with 600+ dedicated faculty and 9,000+ learners, the institution consistently achieves a 94% placement record with strong industry partnerships."
  },
  {
    "id": 21,
    "slug": "miranda",
    "stream": "Science",
    "initials": "MIRANDA",
    "accent": "#1d4ed8",
    "name": "Miranda House, University of Delhi",
    "institutionType": "Public / Autonomous Institute",
    "category": "Science",
    "established": 1966,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "144 Acres",
    "totalStudents": "9,340+",
    "totalStudentsNum": 9340,
    "totalFaculty": "584+",
    "totalFacultyNum": 584,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 2,14,00,00,000 / year",
    "placementRate": 97,
    "avgCtcLpa": 28.6,
    "highestCtcLpa": 67.2,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Miranda%20House%2C%20University%20of%20Delhi%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.miranda.edu.in",
    "email": "admissions@miranda.edu.in",
    "phone": "+91 11 2659 1357",
    "altPhone": "+91 98110 20609",
    "rating": "9.2/10",
    "ratingScore": 9.2,
    "ratingOutOf5": 4.6,
    "reviewCount": 1017,
    "program": "B.Sc (Hons)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 64,200 Total Fees",
    "feeLakhs": 64200,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "miranda-course-1",
        "name": "B.Sc Honours",
        "subtitle": "Data & Physics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Quantitative undergraduate degree spanning computational modeling and lab science.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,81,90,00,000",
        "totalFee": "₹ 54570.00 L",
        "eligibility": "10+2 Science 60%"
      },
      {
        "id": "miranda-course-2",
        "name": "B.Sc Data & AI",
        "subtitle": "Online Degree",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "Flexible industry-aligned program in Python, statistics, and machine learning.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 1,90,99,50,000",
        "totalFee": "₹ 57298.50 L",
        "eligibility": "10+2 Mathematics"
      },
      {
        "id": "miranda-course-3",
        "name": "M.Sc Applied Sci.",
        "subtitle": "Research Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Advanced analytics, genomics, and pure scientific experimentation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 3,53,10,00,000",
        "totalFee": "₹ 70620.00 L",
        "eligibility": "B.Sc + CUET-PG / IIT JAM"
      },
      {
        "id": "miranda-course-4",
        "name": "Ph.D. Sciences",
        "subtitle": "Doctoral Fellow",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral fellowship investigating frontier physics, biosciences, and data theory.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 83,05,87,500",
        "totalFee": "₹ 33223.50 L",
        "eligibility": "M.Sc + CSIR-NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 38,
        "ctc": 33.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 37.8
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 32
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 26.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "B.Sc Honours · Batch 2025",
        "rating": 4.8,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at MIRANDA combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "M.Sc Applied Sci. · Alumni 2024",
        "rating": 4.5,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.6,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "B.Sc Data & AI · Batch 2024",
        "rating": 4.7,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.6,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.8,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Miranda House, University of Delhi recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Miranda House, University of Delhi (MIRANDA) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,14,00,00,000 / year (flagship B.Sc (Hons) fee: ₹ 64,200 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at MIRANDA New Delhi?",
        "a": "In recent placement drives, MIRANDA achieved a 97% placement rate with an average package of ₹ 28.6 LPA and a highest package reaching ₹ 67.2 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 144-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Miranda House, University of Delhi, established in 1966 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc (Hons) across a 144-acre smart campus with 584+ dedicated faculty and 9,340+ learners, the institution consistently achieves a 97% placement record with strong industry partnerships."
  },
  {
    "id": 22,
    "slug": "stephen",
    "stream": "Science",
    "initials": "STEPHEN",
    "accent": "#991b1b",
    "name": "St. Stephen's College, University of Delhi",
    "institutionType": "Public / Autonomous Institute",
    "category": "Science",
    "established": 1973,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "163 Acres",
    "totalStudents": "9,680+",
    "totalStudentsNum": 9680,
    "totalFaculty": "569+",
    "totalFacultyNum": 569,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 44,000 / year",
    "placementRate": 87,
    "avgCtcLpa": 11.6,
    "highestCtcLpa": 27.3,
    "roiMultiple": 8.8,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=St.%20Stephen's%20College%2C%20University%20of%20Delhi%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.stephen.edu.in",
    "email": "admissions@stephen.edu.in",
    "phone": "+91 11 2659 1374",
    "altPhone": "+91 98110 20638",
    "rating": "9.0/10",
    "ratingScore": 9,
    "ratingOutOf5": 4.5,
    "reviewCount": 1054,
    "program": "B.Sc (Hons)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.32 L Total Fees",
    "feeLakhs": 1.32,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/datascience.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "stephen-course-1",
        "name": "B.Sc Honours",
        "subtitle": "Data & Physics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Quantitative undergraduate degree spanning computational modeling and lab science.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 37,333",
        "totalFee": "₹ 1.12 L",
        "eligibility": "10+2 Science 60%"
      },
      {
        "id": "stephen-course-2",
        "name": "B.Sc Data & AI",
        "subtitle": "Online Degree",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Flexible industry-aligned program in Python, statistics, and machine learning.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 39,333",
        "totalFee": "₹ 1.18 L",
        "eligibility": "10+2 Mathematics"
      },
      {
        "id": "stephen-course-3",
        "name": "M.Sc Applied Sci.",
        "subtitle": "Research Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Advanced analytics, genomics, and pure scientific experimentation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 72,500",
        "totalFee": "₹ 1.45 L",
        "eligibility": "B.Sc + CUET-PG / IIT JAM"
      },
      {
        "id": "stephen-course-4",
        "name": "Ph.D. Sciences",
        "subtitle": "Doctoral Fellow",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral fellowship investigating frontier physics, biosciences, and data theory.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 17,000",
        "totalFee": "₹ 68,000",
        "eligibility": "M.Sc + CSIR-NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 39,
        "ctc": 13.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 15.3
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 13
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 10.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "B.Sc Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at STEPHEN combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "M.Sc Applied Sci. · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "B.Sc Data & AI · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is St. Stephen's College, University of Delhi recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, St. Stephen's College, University of Delhi (STEPHEN) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 44,000 / year (flagship B.Sc (Hons) fee: ₹ 1.32 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at STEPHEN New Delhi?",
        "a": "In recent placement drives, STEPHEN achieved a 87% placement rate with an average package of ₹ 11.6 LPA and a highest package reaching ₹ 27.3 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 163-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "St. Stephen's College, University of Delhi, established in 1973 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc (Hons) across a 163-acre smart campus with 569+ dedicated faculty and 9,680+ learners, the institution consistently achieves a 87% placement record with strong industry partnerships."
  },
  {
    "id": 23,
    "slug": "loyola",
    "stream": "Science",
    "initials": "LOYOLA",
    "accent": "#1e40af",
    "name": "Loyola College",
    "institutionType": "Public / Autonomous Institute",
    "category": "Science",
    "established": 1980,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "182 Acres",
    "totalStudents": "10,020+",
    "totalStudentsNum": 10020,
    "totalFaculty": "557+",
    "totalFacultyNum": 557,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 48,333 / year",
    "placementRate": 90,
    "avgCtcLpa": 12.6,
    "highestCtcLpa": 29.6,
    "roiMultiple": 8.7,
    "location": "Chennai, Tamil Nadu",
    "country": "India",
    "city": "Chennai",
    "district": "Chennai Urban",
    "state": "Tamil Nadu",
    "address": "Academic Block & Institutional Campus Road, Chennai, Tamil Nadu",
    "pinCode": "600036",
    "mapsUrl": "https://maps.google.com/?q=Loyola%20College%2C%20Chennai%2C%20Tamil%20Nadu",
    "website": "https://www.loyola.edu.in",
    "email": "admissions@loyola.edu.in",
    "phone": "+91 11 2659 1391",
    "altPhone": "+91 98110 20667",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 1091,
    "program": "B.Sc Data Science",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.45 L Total Fees",
    "feeLakhs": 1.45,
    "image": "./images/loc/chennai.webp",
    "gallery": [
      "./images/loc/chennai.webp",
      "./images/courses/datascience.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "loyola-course-1",
        "name": "B.Sc Honours",
        "subtitle": "Data & Physics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Quantitative undergraduate degree spanning computational modeling and lab science.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 41,000",
        "totalFee": "₹ 1.23 L",
        "eligibility": "10+2 Science 60%"
      },
      {
        "id": "loyola-course-2",
        "name": "B.Sc Data & AI",
        "subtitle": "Online Degree",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "Flexible industry-aligned program in Python, statistics, and machine learning.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 43,000",
        "totalFee": "₹ 1.29 L",
        "eligibility": "10+2 Mathematics"
      },
      {
        "id": "loyola-course-3",
        "name": "M.Sc Applied Sci.",
        "subtitle": "Research Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Advanced analytics, genomics, and pure scientific experimentation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 79,500",
        "totalFee": "₹ 1.59 L",
        "eligibility": "B.Sc + CUET-PG / IIT JAM"
      },
      {
        "id": "loyola-course-4",
        "name": "Ph.D. Sciences",
        "subtitle": "Doctoral Fellow",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral fellowship investigating frontier physics, biosciences, and data theory.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 18,750",
        "totalFee": "₹ 75,000",
        "eligibility": "M.Sc + CSIR-NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 40,
        "ctc": 14.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 16.6
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 14.1
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 11.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "B.Sc Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at LOYOLA combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Chennai."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "M.Sc Applied Sci. · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Chennai. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "B.Sc Data & AI · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Loyola College recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Loyola College (LOYOLA) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 48,333 / year (flagship B.Sc Data Science fee: ₹ 1.45 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at LOYOLA Chennai?",
        "a": "In recent placement drives, LOYOLA achieved a 90% placement rate with an average package of ₹ 12.6 LPA and a highest package reaching ₹ 29.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 182-acre Chennai campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Loyola College, established in 1980 in Chennai, Tamil Nadu, is a premier public / autonomous institute recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc Data Science across a 182-acre smart campus with 557+ dedicated faculty and 10,020+ learners, the institution consistently achieves a 90% placement record with strong industry partnerships."
  },
  {
    "id": 24,
    "slug": "xavier",
    "stream": "Science",
    "initials": "XAVIER",
    "accent": "#b91c1c",
    "name": "St. Xavier's College",
    "institutionType": "Public / Autonomous Institute",
    "category": "Science",
    "established": 1987,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "201 Acres",
    "totalStudents": "10,360+",
    "totalStudentsNum": 10360,
    "totalFaculty": "797+",
    "totalFacultyNum": 797,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 39,333 / year",
    "placementRate": 93,
    "avgCtcLpa": 13.6,
    "highestCtcLpa": 32,
    "roiMultiple": 11.3,
    "location": "Mumbai, Maharashtra",
    "country": "India",
    "city": "Mumbai",
    "district": "Mumbai Urban",
    "state": "Maharashtra",
    "address": "Academic Block & Institutional Campus Road, Mumbai, Maharashtra",
    "pinCode": "400058",
    "mapsUrl": "https://maps.google.com/?q=St.%20Xavier's%20College%2C%20Mumbai%2C%20Maharashtra",
    "website": "https://www.xavier.edu.in",
    "email": "admissions@xavier.edu.in",
    "phone": "+91 11 2659 1408",
    "altPhone": "+91 98110 20696",
    "rating": "8.8/10",
    "ratingScore": 8.8,
    "ratingOutOf5": 4.4,
    "reviewCount": 1128,
    "program": "B.Sc IT",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.18 L Total Fees",
    "feeLakhs": 1.18,
    "image": "./images/loc/mumbai.webp",
    "gallery": [
      "./images/loc/mumbai.webp",
      "./images/courses/datascience.jpg",
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "xavier-course-1",
        "name": "B.Sc Honours",
        "subtitle": "Data & Physics",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Quantitative undergraduate degree spanning computational modeling and lab science.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 33,333",
        "totalFee": "₹ 1.00 L",
        "eligibility": "10+2 Science 60%"
      },
      {
        "id": "xavier-course-2",
        "name": "B.Sc Data & AI",
        "subtitle": "Online Degree",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Flexible industry-aligned program in Python, statistics, and machine learning.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 35,000",
        "totalFee": "₹ 1.05 L",
        "eligibility": "10+2 Mathematics"
      },
      {
        "id": "xavier-course-3",
        "name": "M.Sc Applied Sci.",
        "subtitle": "Research Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Advanced analytics, genomics, and pure scientific experimentation.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 65,000",
        "totalFee": "₹ 1.30 L",
        "eligibility": "B.Sc + CUET-PG / IIT JAM"
      },
      {
        "id": "xavier-course-4",
        "name": "Ph.D. Sciences",
        "subtitle": "Doctoral Fellow",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4–5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral fellowship investigating frontier physics, biosciences, and data theory.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 15,250",
        "totalFee": "₹ 61,000",
        "eligibility": "M.Sc + CSIR-NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 41,
        "ctc": 16
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 18
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 15.2
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 12.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "B.Sc Honours · Batch 2025",
        "rating": 4.6,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at XAVIER combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Mumbai."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "M.Sc Applied Sci. · Alumni 2024",
        "rating": 4.3,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Mumbai. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.4,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "B.Sc Data & AI · Batch 2024",
        "rating": 4.5,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.4,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.6,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is St. Xavier's College recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, St. Xavier's College (XAVIER) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 39,333 / year (flagship B.Sc IT fee: ₹ 1.18 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at XAVIER Mumbai?",
        "a": "In recent placement drives, XAVIER achieved a 93% placement rate with an average package of ₹ 13.6 LPA and a highest package reaching ₹ 32 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 201-acre Mumbai campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "St. Xavier's College, established in 1987 in Mumbai, Maharashtra, is a premier public / autonomous institute recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc IT across a 201-acre smart campus with 797+ dedicated faculty and 10,360+ learners, the institution consistently achieves a 93% placement record with strong industry partnerships."
  },
  {
    "id": 25,
    "slug": "lsr",
    "stream": "Arts",
    "initials": "LSR",
    "accent": "#1e3a8a",
    "name": "Lady Shri Ram College for Women [LSR]",
    "institutionType": "Private / Deemed University",
    "category": "Arts",
    "established": 1998,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "220 Acres",
    "totalStudents": "10,700+",
    "totalStudentsNum": 10700,
    "totalFaculty": "764+",
    "totalFacultyNum": 764,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 2,29,66,66,667 / year",
    "placementRate": 96,
    "avgCtcLpa": 30.7,
    "highestCtcLpa": 72.1,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Lady%20Shri%20Ram%20College%20for%20Women%20%5BLSR%5D%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.lsr.edu.in",
    "email": "admissions@lsr.edu.in",
    "phone": "+91 11 2659 1425",
    "altPhone": "+91 98110 20725",
    "rating": "9.3/10",
    "ratingScore": 9.3,
    "ratingOutOf5": 4.7,
    "reviewCount": 1165,
    "program": "BA (Hons)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 68,900 Total Fees",
    "feeLakhs": 68900,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/bba.jpg",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "lsr-course-1",
        "name": "BA Honours",
        "subtitle": "Economics & Policy",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Critical inquiry across macroeconomics, international relations, and governance.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 1,95,21,66,667",
        "totalFee": "₹ 58565.00 L",
        "eligibility": "10+2 + CUET-UG"
      },
      {
        "id": "lsr-course-2",
        "name": "BA Liberal Arts",
        "subtitle": "Media & Design",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A+",
        "desc": "Flexible major-minor combinations in journalism, psychology, and digital culture.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 1,53,73,31,250",
        "totalFee": "₹ 61493.25 L",
        "eligibility": "10+2 Any Stream"
      },
      {
        "id": "lsr-course-3",
        "name": "MA Public Policy",
        "subtitle": "Governance Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Graduate program training policy analysts, economists, and civil sector leaders.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 3,78,95,00,000",
        "totalFee": "₹ 75790.00 L",
        "eligibility": "Graduation 55% + CUET-PG"
      },
      {
        "id": "lsr-course-4",
        "name": "Ph.D. Humanities",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral scholarship across sociology, literature, economics, and history.",
        "image": "./images/loc/kolcutta.webp",
        "annualFee": "₹ 89,13,93,750",
        "totalFee": "₹ 35655.75 L",
        "eligibility": "MA + UGC-NET / Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 42,
        "ctc": 36.2
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 40.5
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 34.4
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 28.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "BA Honours · Batch 2025",
        "rating": 4.9,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at LSR combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "MA Public Policy · Alumni 2024",
        "rating": 4.6,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.7,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "BA Liberal Arts · Batch 2024",
        "rating": 4.8,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.7,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.9,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Lady Shri Ram College for Women [LSR] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Lady Shri Ram College for Women [LSR] (LSR) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,29,66,66,667 / year (flagship BA (Hons) fee: ₹ 68,900 Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at LSR New Delhi?",
        "a": "In recent placement drives, LSR achieved a 96% placement rate with an average package of ₹ 30.7 LPA and a highest package reaching ₹ 72.1 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 220-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Lady Shri Ram College for Women [LSR], established in 1998 in New Delhi, Delhi NCR, is a premier private / deemed university recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BA (Hons) across a 220-acre smart campus with 764+ dedicated faculty and 10,700+ learners, the institution consistently achieves a 96% placement record with strong industry partnerships."
  },
  {
    "id": 26,
    "slug": "stephen",
    "stream": "Arts",
    "initials": "STEPHEN",
    "accent": "#991b1b",
    "name": "St. Stephen's College, University of Delhi",
    "institutionType": "Public / Autonomous Institute",
    "category": "Arts",
    "established": 1956,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "239 Acres",
    "totalStudents": "11,040+",
    "totalStudentsNum": 11040,
    "totalFaculty": "736+",
    "totalFacultyNum": 736,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 42,667 / year",
    "placementRate": 86,
    "avgCtcLpa": 10.6,
    "highestCtcLpa": 24.9,
    "roiMultiple": 8.3,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=St.%20Stephen's%20College%2C%20University%20of%20Delhi%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.stephen.edu.in",
    "email": "admissions@stephen.edu.in",
    "phone": "+91 11 2659 1442",
    "altPhone": "+91 98110 20754",
    "rating": "9.2/10",
    "ratingScore": 9.2,
    "ratingOutOf5": 4.6,
    "reviewCount": 1202,
    "program": "BA (Hons) Economics",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.28 L Total Fees",
    "feeLakhs": 1.28,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/bba.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "stephen-course-1",
        "name": "BA Honours",
        "subtitle": "Economics & Policy",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Critical inquiry across macroeconomics, international relations, and governance.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 36,333",
        "totalFee": "₹ 1.09 L",
        "eligibility": "10+2 + CUET-UG"
      },
      {
        "id": "stephen-course-2",
        "name": "BA Liberal Arts",
        "subtitle": "Media & Design",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Flexible major-minor combinations in journalism, psychology, and digital culture.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 28,500",
        "totalFee": "₹ 1.14 L",
        "eligibility": "10+2 Any Stream"
      },
      {
        "id": "stephen-course-3",
        "name": "MA Public Policy",
        "subtitle": "Governance Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Graduate program training policy analysts, economists, and civil sector leaders.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 70,500",
        "totalFee": "₹ 1.41 L",
        "eligibility": "Graduation 55% + CUET-PG"
      },
      {
        "id": "stephen-course-4",
        "name": "Ph.D. Humanities",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral scholarship across sociology, literature, economics, and history.",
        "image": "./images/loc/kolcutta.webp",
        "annualFee": "₹ 16,500",
        "totalFee": "₹ 66,000",
        "eligibility": "MA + UGC-NET / Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 43,
        "ctc": 12.5
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 14
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 11.9
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 10
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "BA Honours · Batch 2025",
        "rating": 4.8,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at STEPHEN combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "MA Public Policy · Alumni 2024",
        "rating": 4.5,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.6,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "BA Liberal Arts · Batch 2024",
        "rating": 4.7,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.6,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.8,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is St. Stephen's College, University of Delhi recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, St. Stephen's College, University of Delhi (STEPHEN) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 42,667 / year (flagship BA (Hons) Economics fee: ₹ 1.28 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at STEPHEN New Delhi?",
        "a": "In recent placement drives, STEPHEN achieved a 86% placement rate with an average package of ₹ 10.6 LPA and a highest package reaching ₹ 24.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 239-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "St. Stephen's College, University of Delhi, established in 1956 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BA (Hons) Economics across a 239-acre smart campus with 736+ dedicated faculty and 11,040+ learners, the institution consistently achieves a 86% placement record with strong industry partnerships."
  },
  {
    "id": 27,
    "slug": "hindu",
    "stream": "Arts",
    "initials": "HINDU",
    "accent": "#1d4ed8",
    "name": "Hindu College, University of Delhi",
    "institutionType": "Public / Autonomous Institute",
    "category": "Arts",
    "established": 1963,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "258 Acres",
    "totalStudents": "11,380+",
    "totalStudentsNum": 11380,
    "totalFaculty": "711+",
    "totalFacultyNum": 711,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 2,41,00,00,000 / year",
    "placementRate": 89,
    "avgCtcLpa": 29.6,
    "highestCtcLpa": 69.6,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Hindu%20College%2C%20University%20of%20Delhi%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.hindu.edu.in",
    "email": "admissions@hindu.edu.in",
    "phone": "+91 11 2659 1459",
    "altPhone": "+91 98110 20783",
    "rating": "9.1/10",
    "ratingScore": 9.1,
    "ratingOutOf5": 4.5,
    "reviewCount": 1239,
    "program": "BA (Hons) Political Science",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 72,300 Total Fees",
    "feeLakhs": 72300,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/bba.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "hindu-course-1",
        "name": "BA Honours",
        "subtitle": "Economics & Policy",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Critical inquiry across macroeconomics, international relations, and governance.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 2,04,85,00,000",
        "totalFee": "₹ 61455.00 L",
        "eligibility": "10+2 + CUET-UG"
      },
      {
        "id": "hindu-course-2",
        "name": "BA Liberal Arts",
        "subtitle": "Media & Design",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A+",
        "desc": "Flexible major-minor combinations in journalism, psychology, and digital culture.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 1,61,31,93,750",
        "totalFee": "₹ 64527.75 L",
        "eligibility": "10+2 Any Stream"
      },
      {
        "id": "hindu-course-3",
        "name": "MA Public Policy",
        "subtitle": "Governance Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Graduate program training policy analysts, economists, and civil sector leaders.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 3,97,65,00,000",
        "totalFee": "₹ 79530.00 L",
        "eligibility": "Graduation 55% + CUET-PG"
      },
      {
        "id": "hindu-course-4",
        "name": "Ph.D. Humanities",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral scholarship across sociology, literature, economics, and history.",
        "image": "./images/loc/kolcutta.webp",
        "annualFee": "₹ 93,53,81,250",
        "totalFee": "₹ 37415.25 L",
        "eligibility": "MA + UGC-NET / Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 44,
        "ctc": 34.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 39.1
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 33.2
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 27.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "BA Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at HINDU combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "MA Public Policy · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "BA Liberal Arts · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Hindu College, University of Delhi recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Hindu College, University of Delhi (HINDU) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,41,00,00,000 / year (flagship BA (Hons) Political Science fee: ₹ 72,300 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at HINDU New Delhi?",
        "a": "In recent placement drives, HINDU achieved a 89% placement rate with an average package of ₹ 29.6 LPA and a highest package reaching ₹ 69.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 258-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Hindu College, University of Delhi, established in 1963 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BA (Hons) Political Science across a 258-acre smart campus with 711+ dedicated faculty and 11,380+ learners, the institution consistently achieves a 89% placement record with strong industry partnerships."
  },
  {
    "id": 28,
    "slug": "christ",
    "stream": "Arts",
    "initials": "CHRIST",
    "accent": "#1e40af",
    "name": "Christ University",
    "institutionType": "Private / Deemed University",
    "category": "Arts",
    "established": 2007,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "277 Acres",
    "totalStudents": "11,720+",
    "totalStudentsNum": 11720,
    "totalFaculty": "689+",
    "totalFacultyNum": 689,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 95,000 / year",
    "placementRate": 92,
    "avgCtcLpa": 12.6,
    "highestCtcLpa": 29.6,
    "roiMultiple": 4.4,
    "location": "Bangalore, Karnataka",
    "country": "India",
    "city": "Bangalore",
    "district": "Bangalore Urban",
    "state": "Karnataka",
    "address": "Academic Block & Institutional Campus Road, Bangalore, Karnataka",
    "pinCode": "560076",
    "mapsUrl": "https://maps.google.com/?q=Christ%20University%2C%20Bangalore%2C%20Karnataka",
    "website": "https://www.christ.edu.in",
    "email": "admissions@christ.edu.in",
    "phone": "+91 11 2659 1476",
    "altPhone": "+91 98110 20812",
    "rating": "8.8/10",
    "ratingScore": 8.8,
    "ratingOutOf5": 4.4,
    "reviewCount": 1276,
    "program": "BA Psychology",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 2.85 L Total Fees",
    "feeLakhs": 2.85,
    "image": "./images/loc/banglore.webp",
    "gallery": [
      "./images/loc/banglore.webp",
      "./images/courses/bba.jpg",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "christ-course-1",
        "name": "BA Honours",
        "subtitle": "Economics & Policy",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Critical inquiry across macroeconomics, international relations, and governance.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 80,667",
        "totalFee": "₹ 2.42 L",
        "eligibility": "10+2 + CUET-UG"
      },
      {
        "id": "christ-course-2",
        "name": "BA Liberal Arts",
        "subtitle": "Media & Design",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Flexible major-minor combinations in journalism, psychology, and digital culture.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 63,500",
        "totalFee": "₹ 2.54 L",
        "eligibility": "10+2 Any Stream"
      },
      {
        "id": "christ-course-3",
        "name": "MA Public Policy",
        "subtitle": "Governance Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Graduate program training policy analysts, economists, and civil sector leaders.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 1,57,000",
        "totalFee": "₹ 3.14 L",
        "eligibility": "Graduation 55% + CUET-PG"
      },
      {
        "id": "christ-course-4",
        "name": "Ph.D. Humanities",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral scholarship across sociology, literature, economics, and history.",
        "image": "./images/loc/kolcutta.webp",
        "annualFee": "₹ 36,750",
        "totalFee": "₹ 1.47 L",
        "eligibility": "MA + UGC-NET / Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 38,
        "ctc": 14.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 16.6
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 14.1
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 11.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "BA Honours · Batch 2025",
        "rating": 4.6,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at CHRIST combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Bangalore."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "MA Public Policy · Alumni 2024",
        "rating": 4.3,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Bangalore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.4,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "BA Liberal Arts · Batch 2024",
        "rating": 4.5,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.4,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.6,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Christ University recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Christ University (CHRIST) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 95,000 / year (flagship BA Psychology fee: ₹ 2.85 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at CHRIST Bangalore?",
        "a": "In recent placement drives, CHRIST achieved a 92% placement rate with an average package of ₹ 12.6 LPA and a highest package reaching ₹ 29.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 277-acre Bangalore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Christ University, established in 2007 in Bangalore, Karnataka, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BA Psychology across a 277-acre smart campus with 689+ dedicated faculty and 11,720+ learners, the institution consistently achieves a 92% placement record with strong industry partnerships."
  },
  {
    "id": 29,
    "slug": "jmi",
    "stream": "Arts",
    "initials": "JMI",
    "accent": "#0f766e",
    "name": "Jamia Millia Islamia [JMI]",
    "institutionType": "Public / Autonomous Institute",
    "category": "Arts",
    "established": 1977,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "296 Acres",
    "totalStudents": "12,060+",
    "totalStudentsNum": 12060,
    "totalFaculty": "670+",
    "totalFacultyNum": 670,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 82,00,00,000 / year",
    "placementRate": 95,
    "avgCtcLpa": 31.6,
    "highestCtcLpa": 74.3,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Jamia%20Millia%20Islamia%20%5BJMI%5D%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.jmi.edu.in",
    "email": "admissions@jmi.edu.in",
    "phone": "+91 11 2659 1493",
    "altPhone": "+91 98110 20841",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 1313,
    "program": "BA Mass Media",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 24,600 Total Fees",
    "feeLakhs": 24600,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/bba.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "jmi-course-1",
        "name": "BA Honours",
        "subtitle": "Economics & Policy",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Critical inquiry across macroeconomics, international relations, and governance.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 69,70,00,000",
        "totalFee": "₹ 20910.00 L",
        "eligibility": "10+2 + CUET-UG"
      },
      {
        "id": "jmi-course-2",
        "name": "BA Liberal Arts",
        "subtitle": "Media & Design",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A+",
        "desc": "Flexible major-minor combinations in journalism, psychology, and digital culture.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 54,88,87,500",
        "totalFee": "₹ 21955.50 L",
        "eligibility": "10+2 Any Stream"
      },
      {
        "id": "jmi-course-3",
        "name": "MA Public Policy",
        "subtitle": "Governance Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Graduate program training policy analysts, economists, and civil sector leaders.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 1,35,30,00,000",
        "totalFee": "₹ 27060.00 L",
        "eligibility": "Graduation 55% + CUET-PG"
      },
      {
        "id": "jmi-course-4",
        "name": "Ph.D. Humanities",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral scholarship across sociology, literature, economics, and history.",
        "image": "./images/loc/kolcutta.webp",
        "annualFee": "₹ 31,82,62,500",
        "totalFee": "₹ 12730.50 L",
        "eligibility": "MA + UGC-NET / Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 39,
        "ctc": 37.3
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 41.7
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 35.4
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 29.7
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "BA Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at JMI combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "MA Public Policy · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "BA Liberal Arts · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Jamia Millia Islamia [JMI] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Jamia Millia Islamia [JMI] (JMI) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 82,00,00,000 / year (flagship BA Mass Media fee: ₹ 24,600 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at JMI New Delhi?",
        "a": "In recent placement drives, JMI achieved a 95% placement rate with an average package of ₹ 31.6 LPA and a highest package reaching ₹ 74.3 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 296-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Jamia Millia Islamia [JMI], established in 1977 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BA Mass Media across a 296-acre smart campus with 670+ dedicated faculty and 12,060+ learners, the institution consistently achieves a 95% placement record with strong industry partnerships."
  },
  {
    "id": 30,
    "slug": "presi",
    "stream": "Arts",
    "initials": "PRESI",
    "accent": "#111111",
    "name": "Presidency University",
    "institutionType": "Private / Deemed University",
    "category": "Arts",
    "established": 2013,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "315 Acres",
    "totalStudents": "12,400+",
    "totalStudentsNum": 12400,
    "totalFaculty": "954+",
    "totalFacultyNum": 954,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 61,33,33,333 / year",
    "placementRate": 98,
    "avgCtcLpa": 27.6,
    "highestCtcLpa": 64.9,
    "roiMultiple": 0,
    "location": "Kolkata, West Bengal",
    "country": "India",
    "city": "Kolkata",
    "district": "Kolkata Urban",
    "state": "West Bengal",
    "address": "Academic Block & Institutional Campus Road, Kolkata, West Bengal",
    "pinCode": "700073",
    "mapsUrl": "https://maps.google.com/?q=Presidency%20University%2C%20Kolkata%2C%20West%20Bengal",
    "website": "https://www.presi.edu.in",
    "email": "admissions@presi.edu.in",
    "phone": "+91 11 2659 1510",
    "altPhone": "+91 98110 20870",
    "rating": "8.7/10",
    "ratingScore": 8.7,
    "ratingOutOf5": 4.3,
    "reviewCount": 1350,
    "program": "BA (Hons) English",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 18,400 Total Fees",
    "feeLakhs": 18400,
    "image": "./images/loc/kolcutta.webp",
    "gallery": [
      "./images/loc/kolcutta.webp",
      "./images/courses/bba.jpg",
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "presi-course-1",
        "name": "BA Honours",
        "subtitle": "Economics & Policy",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Critical inquiry across macroeconomics, international relations, and governance.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 52,13,33,333",
        "totalFee": "₹ 15640.00 L",
        "eligibility": "10+2 + CUET-UG"
      },
      {
        "id": "presi-course-2",
        "name": "BA Liberal Arts",
        "subtitle": "Media & Design",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Flexible major-minor combinations in journalism, psychology, and digital culture.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 41,05,50,000",
        "totalFee": "₹ 16422.00 L",
        "eligibility": "10+2 Any Stream"
      },
      {
        "id": "presi-course-3",
        "name": "MA Public Policy",
        "subtitle": "Governance Track",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Graduate program training policy analysts, economists, and civil sector leaders.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 1,01,20,00,000",
        "totalFee": "₹ 20240.00 L",
        "eligibility": "Graduation 55% + CUET-PG"
      },
      {
        "id": "presi-course-4",
        "name": "Ph.D. Humanities",
        "subtitle": "Doctoral Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral scholarship across sociology, literature, economics, and history.",
        "image": "./images/loc/kolcutta.webp",
        "annualFee": "₹ 23,80,50,000",
        "totalFee": "₹ 9522.00 L",
        "eligibility": "MA + UGC-NET / Interview"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 40,
        "ctc": 32.6
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 36.4
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 30.9
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 25.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "BA Honours · Batch 2025",
        "rating": 4.5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at PRESI combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Kolkata."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "MA Public Policy · Alumni 2024",
        "rating": 4.2,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Kolkata. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.3,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "BA Liberal Arts · Batch 2024",
        "rating": 4.4,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.3,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Presidency University recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Presidency University (PRESI) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 61,33,33,333 / year (flagship BA (Hons) English fee: ₹ 18,400 Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at PRESI Kolkata?",
        "a": "In recent placement drives, PRESI achieved a 98% placement rate with an average package of ₹ 27.6 LPA and a highest package reaching ₹ 64.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 315-acre Kolkata campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Presidency University, established in 2013 in Kolkata, West Bengal, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BA (Hons) English across a 315-acre smart campus with 954+ dedicated faculty and 12,400+ learners, the institution consistently achieves a 98% placement record with strong industry partnerships."
  },
  {
    "id": 31,
    "slug": "srcc",
    "stream": "Commerce",
    "initials": "SRCC",
    "accent": "#1d4ed8",
    "name": "Shri Ram College of Commerce [SRCC]",
    "institutionType": "Public / Autonomous Institute",
    "category": "Commerce",
    "established": 1991,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "44 Acres",
    "totalStudents": "12,740+",
    "totalStudentsNum": 12740,
    "totalFaculty": "910+",
    "totalFacultyNum": 910,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 3,08,00,00,000 / year",
    "placementRate": 88,
    "avgCtcLpa": 31.7,
    "highestCtcLpa": 74.5,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Shri%20Ram%20College%20of%20Commerce%20%5BSRCC%5D%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.srcc.edu.in",
    "email": "admissions@srcc.edu.in",
    "phone": "+91 11 2659 1527",
    "altPhone": "+91 98110 20899",
    "rating": "9.5/10",
    "ratingScore": 9.5,
    "ratingOutOf5": 4.8,
    "reviewCount": 1387,
    "program": "B.Com (Hons)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 92,400 Total Fees",
    "feeLakhs": 92400,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/bcom.jpg",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "srcc-course-1",
        "name": "B.Com Honours",
        "subtitle": "Finance & ACCA",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Comprehensive accounting, audit, and financial markets undergraduate program.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 2,61,80,00,000",
        "totalFee": "₹ 78540.00 L",
        "eligibility": "10+2 Commerce + CUET"
      },
      {
        "id": "srcc-course-2",
        "name": "Online B.Com",
        "subtitle": "Accounting Core",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "UGC-entitled online commerce track designed alongside CA / CFA preparation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 2,74,89,00,000",
        "totalFee": "₹ 82467.00 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "srcc-course-3",
        "name": "M.Com FinTech",
        "subtitle": "Corporate & Tax",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "Postgraduate specialization in algorithmic finance, GST compliance, and valuation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 5,08,20,00,000",
        "totalFee": "₹ 101640.00 L",
        "eligibility": "B.Com / BBA 50%"
      },
      {
        "id": "srcc-course-4",
        "name": "Ph.D. Commerce",
        "subtitle": "Financial Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral research in capital markets, corporate governance, and monetary policy.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 1,59,39,00,000",
        "totalFee": "₹ 47817.00 L",
        "eligibility": "M.Com / MBA + UGC-NET"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 41,
        "ctc": 37.4
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 41.8
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 35.5
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 29.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "B.Com Honours · Batch 2025",
        "rating": 5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at SRCC combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "M.Com FinTech · Alumni 2024",
        "rating": 4.7,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.8,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Online B.Com · Batch 2024",
        "rating": 4.9,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.8,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Shri Ram College of Commerce [SRCC] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Shri Ram College of Commerce [SRCC] (SRCC) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 3,08,00,00,000 / year (flagship B.Com (Hons) fee: ₹ 92,400 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at SRCC New Delhi?",
        "a": "In recent placement drives, SRCC achieved a 88% placement rate with an average package of ₹ 31.7 LPA and a highest package reaching ₹ 74.5 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 44-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Shri Ram College of Commerce [SRCC], established in 1991 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Com (Hons) across a 44-acre smart campus with 910+ dedicated faculty and 12,740+ learners, the institution consistently achieves a 88% placement record with strong industry partnerships."
  },
  {
    "id": 32,
    "slug": "hindu",
    "stream": "Commerce",
    "initials": "HINDU",
    "accent": "#1e3a8a",
    "name": "Hindu College, University of Delhi",
    "institutionType": "Public / Autonomous Institute",
    "category": "Commerce",
    "established": 1998,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "63 Acres",
    "totalStudents": "13,080+",
    "totalStudentsNum": 13080,
    "totalFaculty": "872+",
    "totalFacultyNum": 872,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 2,56,00,00,000 / year",
    "placementRate": 91,
    "avgCtcLpa": 29.6,
    "highestCtcLpa": 69.6,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Hindu%20College%2C%20University%20of%20Delhi%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.hindu.edu.in",
    "email": "admissions@hindu.edu.in",
    "phone": "+91 11 2659 1544",
    "altPhone": "+91 98110 20928",
    "rating": "9.1/10",
    "ratingScore": 9.1,
    "ratingOutOf5": 4.5,
    "reviewCount": 1424,
    "program": "B.Com (Hons)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 76,800 Total Fees",
    "feeLakhs": 76800,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/bcom.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "hindu-course-1",
        "name": "B.Com Honours",
        "subtitle": "Finance & ACCA",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Comprehensive accounting, audit, and financial markets undergraduate program.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 2,17,60,00,000",
        "totalFee": "₹ 65280.00 L",
        "eligibility": "10+2 Commerce + CUET"
      },
      {
        "id": "hindu-course-2",
        "name": "Online B.Com",
        "subtitle": "Accounting Core",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "UGC-entitled online commerce track designed alongside CA / CFA preparation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 2,28,48,00,000",
        "totalFee": "₹ 68544.00 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "hindu-course-3",
        "name": "M.Com FinTech",
        "subtitle": "Corporate & Tax",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Postgraduate specialization in algorithmic finance, GST compliance, and valuation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 4,22,40,00,000",
        "totalFee": "₹ 84480.00 L",
        "eligibility": "B.Com / BBA 50%"
      },
      {
        "id": "hindu-course-4",
        "name": "Ph.D. Commerce",
        "subtitle": "Financial Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral research in capital markets, corporate governance, and monetary policy.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 1,32,48,00,000",
        "totalFee": "₹ 39744.00 L",
        "eligibility": "M.Com / MBA + UGC-NET"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 42,
        "ctc": 34.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 39.1
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 33.2
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 27.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "B.Com Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at HINDU combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "M.Com FinTech · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Online B.Com · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Hindu College, University of Delhi recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Hindu College, University of Delhi (HINDU) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,56,00,00,000 / year (flagship B.Com (Hons) fee: ₹ 76,800 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at HINDU New Delhi?",
        "a": "In recent placement drives, HINDU achieved a 91% placement rate with an average package of ₹ 29.6 LPA and a highest package reaching ₹ 69.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 63-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Hindu College, University of Delhi, established in 1998 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Com (Hons) across a 63-acre smart campus with 872+ dedicated faculty and 13,080+ learners, the institution consistently achieves a 91% placement record with strong industry partnerships."
  },
  {
    "id": 33,
    "slug": "hansraj",
    "stream": "Commerce",
    "initials": "HANSRAJ",
    "accent": "#b91c1c",
    "name": "Hansraj College, University of Delhi",
    "institutionType": "Public / Autonomous Institute",
    "category": "Commerce",
    "established": 1960,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "82 Acres",
    "totalStudents": "13,420+",
    "totalStudentsNum": 13420,
    "totalFaculty": "839+",
    "totalFacultyNum": 839,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 2,65,00,00,000 / year",
    "placementRate": 94,
    "avgCtcLpa": 30.6,
    "highestCtcLpa": 71.9,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Hansraj%20College%2C%20University%20of%20Delhi%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.hansraj.edu.in",
    "email": "admissions@hansraj.edu.in",
    "phone": "+91 11 2659 1561",
    "altPhone": "+91 98110 20957",
    "rating": "9.0/10",
    "ratingScore": 9,
    "ratingOutOf5": 4.5,
    "reviewCount": 1461,
    "program": "B.Com (Hons)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 79,500 Total Fees",
    "feeLakhs": 79500,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/bcom.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "hansraj-course-1",
        "name": "B.Com Honours",
        "subtitle": "Finance & ACCA",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Comprehensive accounting, audit, and financial markets undergraduate program.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 2,25,25,00,000",
        "totalFee": "₹ 67575.00 L",
        "eligibility": "10+2 Commerce + CUET"
      },
      {
        "id": "hansraj-course-2",
        "name": "Online B.Com",
        "subtitle": "Accounting Core",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "UGC-entitled online commerce track designed alongside CA / CFA preparation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 2,36,51,25,000",
        "totalFee": "₹ 70953.75 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "hansraj-course-3",
        "name": "M.Com FinTech",
        "subtitle": "Corporate & Tax",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "Postgraduate specialization in algorithmic finance, GST compliance, and valuation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 4,37,25,00,000",
        "totalFee": "₹ 87450.00 L",
        "eligibility": "B.Com / BBA 50%"
      },
      {
        "id": "hansraj-course-4",
        "name": "Ph.D. Commerce",
        "subtitle": "Financial Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral research in capital markets, corporate governance, and monetary policy.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 1,37,13,75,000",
        "totalFee": "₹ 41141.25 L",
        "eligibility": "M.Com / MBA + UGC-NET"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 43,
        "ctc": 36.1
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 40.4
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 34.3
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 28.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "B.Com Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at HANSRAJ combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "M.Com FinTech · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Online B.Com · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Hansraj College, University of Delhi recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Hansraj College, University of Delhi (HANSRAJ) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,65,00,00,000 / year (flagship B.Com (Hons) fee: ₹ 79,500 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at HANSRAJ New Delhi?",
        "a": "In recent placement drives, HANSRAJ achieved a 94% placement rate with an average package of ₹ 30.6 LPA and a highest package reaching ₹ 71.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 82-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Hansraj College, University of Delhi, established in 1960 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Com (Hons) across a 82-acre smart campus with 839+ dedicated faculty and 13,420+ learners, the institution consistently achieves a 94% placement record with strong industry partnerships."
  },
  {
    "id": 34,
    "slug": "nmims",
    "stream": "Commerce",
    "initials": "NMIMS",
    "accent": "#991b1b",
    "name": "Narsee Monjee College of Commerce & Economics",
    "institutionType": "Private / Deemed University",
    "category": "Commerce",
    "established": 2001,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "101 Acres",
    "totalStudents": "13,760+",
    "totalStudentsNum": 13760,
    "totalFaculty": "809+",
    "totalFacultyNum": 809,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 51,667 / year",
    "placementRate": 97,
    "avgCtcLpa": 13.6,
    "highestCtcLpa": 32,
    "roiMultiple": 8.8,
    "location": "Mumbai, Maharashtra",
    "country": "India",
    "city": "Mumbai",
    "district": "Mumbai Urban",
    "state": "Maharashtra",
    "address": "Academic Block & Institutional Campus Road, Mumbai, Maharashtra",
    "pinCode": "400058",
    "mapsUrl": "https://maps.google.com/?q=Narsee%20Monjee%20College%20of%20Commerce%20%26%20Economics%2C%20Mumbai%2C%20Maharashtra",
    "website": "https://www.nmims.edu.in",
    "email": "admissions@nmims.edu.in",
    "phone": "+91 11 2659 1578",
    "altPhone": "+91 98110 20986",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 1498,
    "program": "B.Com",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.55 L Total Fees",
    "feeLakhs": 1.55,
    "image": "./images/loc/mumbai.webp",
    "gallery": [
      "./images/loc/mumbai.webp",
      "./images/courses/bcom.jpg",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "nmims-course-1",
        "name": "B.Com Honours",
        "subtitle": "Finance & ACCA",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Comprehensive accounting, audit, and financial markets undergraduate program.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 44,000",
        "totalFee": "₹ 1.32 L",
        "eligibility": "10+2 Commerce + CUET"
      },
      {
        "id": "nmims-course-2",
        "name": "Online B.Com",
        "subtitle": "Accounting Core",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "UGC-entitled online commerce track designed alongside CA / CFA preparation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 46,000",
        "totalFee": "₹ 1.38 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "nmims-course-3",
        "name": "M.Com FinTech",
        "subtitle": "Corporate & Tax",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Postgraduate specialization in algorithmic finance, GST compliance, and valuation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 85,500",
        "totalFee": "₹ 1.71 L",
        "eligibility": "B.Com / BBA 50%"
      },
      {
        "id": "nmims-course-4",
        "name": "Ph.D. Commerce",
        "subtitle": "Financial Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral research in capital markets, corporate governance, and monetary policy.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 26,667",
        "totalFee": "₹ 80,000",
        "eligibility": "M.Com / MBA + UGC-NET"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 44,
        "ctc": 16
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 18
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 15.2
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 12.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "B.Com Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at NMIMS combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Mumbai."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "M.Com FinTech · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Mumbai. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Online B.Com · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Narsee Monjee College of Commerce & Economics recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Narsee Monjee College of Commerce & Economics (NMIMS) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 51,667 / year (flagship B.Com fee: ₹ 1.55 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at NMIMS Mumbai?",
        "a": "In recent placement drives, NMIMS achieved a 97% placement rate with an average package of ₹ 13.6 LPA and a highest package reaching ₹ 32 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 101-acre Mumbai campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Narsee Monjee College of Commerce & Economics, established in 2001 in Mumbai, Maharashtra, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Com across a 101-acre smart campus with 809+ dedicated faculty and 13,760+ learners, the institution consistently achieves a 97% placement record with strong industry partnerships."
  },
  {
    "id": 35,
    "slug": "loyola",
    "stream": "Commerce",
    "initials": "LOYOLA",
    "accent": "#1e40af",
    "name": "Loyola College",
    "institutionType": "Public / Autonomous Institute",
    "category": "Commerce",
    "established": 1974,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "120 Acres",
    "totalStudents": "14,100+",
    "totalStudentsNum": 14100,
    "totalFaculty": "783+",
    "totalFacultyNum": 783,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 54,000 / year",
    "placementRate": 87,
    "avgCtcLpa": 9.6,
    "highestCtcLpa": 22.6,
    "roiMultiple": 5.9,
    "location": "Chennai, Tamil Nadu",
    "country": "India",
    "city": "Chennai",
    "district": "Chennai Urban",
    "state": "Tamil Nadu",
    "address": "Academic Block & Institutional Campus Road, Chennai, Tamil Nadu",
    "pinCode": "600036",
    "mapsUrl": "https://maps.google.com/?q=Loyola%20College%2C%20Chennai%2C%20Tamil%20Nadu",
    "website": "https://www.loyola.edu.in",
    "email": "admissions@loyola.edu.in",
    "phone": "+91 11 2659 1595",
    "altPhone": "+91 98110 21015",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 1535,
    "program": "B.Com Corporate",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.62 L Total Fees",
    "feeLakhs": 1.62,
    "image": "./images/loc/chennai.webp",
    "gallery": [
      "./images/loc/chennai.webp",
      "./images/courses/bcom.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "loyola-course-1",
        "name": "B.Com Honours",
        "subtitle": "Finance & ACCA",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Comprehensive accounting, audit, and financial markets undergraduate program.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 46,000",
        "totalFee": "₹ 1.38 L",
        "eligibility": "10+2 Commerce + CUET"
      },
      {
        "id": "loyola-course-2",
        "name": "Online B.Com",
        "subtitle": "Accounting Core",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "UGC-entitled online commerce track designed alongside CA / CFA preparation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 48,333",
        "totalFee": "₹ 1.45 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "loyola-course-3",
        "name": "M.Com FinTech",
        "subtitle": "Corporate & Tax",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "Postgraduate specialization in algorithmic finance, GST compliance, and valuation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 89,000",
        "totalFee": "₹ 1.78 L",
        "eligibility": "B.Com / BBA 50%"
      },
      {
        "id": "loyola-course-4",
        "name": "Ph.D. Commerce",
        "subtitle": "Financial Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral research in capital markets, corporate governance, and monetary policy.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 28,000",
        "totalFee": "₹ 84,000",
        "eligibility": "M.Com / MBA + UGC-NET"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 38,
        "ctc": 11.3
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 12.7
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 10.8
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "B.Com Honours · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at LOYOLA combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Chennai."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "M.Com FinTech · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Chennai. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Online B.Com · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Loyola College recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Loyola College (LOYOLA) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 54,000 / year (flagship B.Com Corporate fee: ₹ 1.62 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at LOYOLA Chennai?",
        "a": "In recent placement drives, LOYOLA achieved a 87% placement rate with an average package of ₹ 9.6 LPA and a highest package reaching ₹ 22.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 120-acre Chennai campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Loyola College, established in 1974 in Chennai, Tamil Nadu, is a premier public / autonomous institute recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Com Corporate across a 120-acre smart campus with 783+ dedicated faculty and 14,100+ learners, the institution consistently achieves a 87% placement record with strong industry partnerships."
  },
  {
    "id": 36,
    "slug": "christ",
    "stream": "Commerce",
    "initials": "CHRIST",
    "accent": "#111111",
    "name": "Christ University",
    "institutionType": "Private / Deemed University",
    "category": "Commerce",
    "established": 2007,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "139 Acres",
    "totalStudents": "14,440+",
    "totalStudentsNum": 14440,
    "totalFaculty": "1111+",
    "totalFacultyNum": 1111,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 1,15,000 / year",
    "placementRate": 90,
    "avgCtcLpa": 10.6,
    "highestCtcLpa": 24.9,
    "roiMultiple": 3.1,
    "location": "Bangalore, Karnataka",
    "country": "India",
    "city": "Bangalore",
    "district": "Bangalore Urban",
    "state": "Karnataka",
    "address": "Academic Block & Institutional Campus Road, Bangalore, Karnataka",
    "pinCode": "560076",
    "mapsUrl": "https://maps.google.com/?q=Christ%20University%2C%20Bangalore%2C%20Karnataka",
    "website": "https://www.christ.edu.in",
    "email": "admissions@christ.edu.in",
    "phone": "+91 11 2659 1612",
    "altPhone": "+91 98110 21044",
    "rating": "8.8/10",
    "ratingScore": 8.8,
    "ratingOutOf5": 4.4,
    "reviewCount": 1572,
    "program": "B.Com (Hons)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 3.45 L Total Fees",
    "feeLakhs": 3.45,
    "image": "./images/loc/banglore.webp",
    "gallery": [
      "./images/loc/banglore.webp",
      "./images/courses/bcom.jpg",
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "christ-course-1",
        "name": "B.Com Honours",
        "subtitle": "Finance & ACCA",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Comprehensive accounting, audit, and financial markets undergraduate program.",
        "image": "./images/courses/bcom.jpg",
        "annualFee": "₹ 97,667",
        "totalFee": "₹ 2.93 L",
        "eligibility": "10+2 Commerce + CUET"
      },
      {
        "id": "christ-course-2",
        "name": "Online B.Com",
        "subtitle": "Accounting Core",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "UGC-entitled online commerce track designed alongside CA / CFA preparation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 1,02,667",
        "totalFee": "₹ 3.08 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "christ-course-3",
        "name": "M.Com FinTech",
        "subtitle": "Corporate & Tax",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Postgraduate specialization in algorithmic finance, GST compliance, and valuation.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 1,90,000",
        "totalFee": "₹ 3.80 L",
        "eligibility": "B.Com / BBA 50%"
      },
      {
        "id": "christ-course-4",
        "name": "Ph.D. Commerce",
        "subtitle": "Financial Research",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral research in capital markets, corporate governance, and monetary policy.",
        "image": "./images/courses/mba.jpg",
        "annualFee": "₹ 59,667",
        "totalFee": "₹ 1.79 L",
        "eligibility": "M.Com / MBA + UGC-NET"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 39,
        "ctc": 12.5
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 14
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 11.9
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 10
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "B.Com Honours · Batch 2025",
        "rating": 4.6,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at CHRIST combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Bangalore."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "M.Com FinTech · Alumni 2024",
        "rating": 4.3,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Bangalore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.4,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Online B.Com · Batch 2024",
        "rating": 4.5,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.4,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.6,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Christ University recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Christ University (CHRIST) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 1,15,000 / year (flagship B.Com (Hons) fee: ₹ 3.45 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at CHRIST Bangalore?",
        "a": "In recent placement drives, CHRIST achieved a 90% placement rate with an average package of ₹ 10.6 LPA and a highest package reaching ₹ 24.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 139-acre Bangalore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Christ University, established in 2007 in Bangalore, Karnataka, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Com (Hons) across a 139-acre smart campus with 1111+ dedicated faculty and 14,440+ learners, the institution consistently achieves a 90% placement record with strong industry partnerships."
  },
  {
    "id": 37,
    "slug": "cie",
    "stream": "Education",
    "initials": "CIE",
    "accent": "#1e3a8a",
    "name": "Central Institute of Education [CIE], DU",
    "institutionType": "Private / Deemed University",
    "category": "Education",
    "established": 2010,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "158 Acres",
    "totalStudents": "14,780+",
    "totalStudentsNum": 14780,
    "totalFaculty": "1056+",
    "totalFacultyNum": 1056,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 72,66,66,667 / year",
    "placementRate": 93,
    "avgCtcLpa": 32.7,
    "highestCtcLpa": 76.8,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Central%20Institute%20of%20Education%20%5BCIE%5D%2C%20DU%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.cie.edu.in",
    "email": "admissions@cie.edu.in",
    "phone": "+91 11 2659 1629",
    "altPhone": "+91 98110 21073",
    "rating": "9.1/10",
    "ratingScore": 9.1,
    "ratingOutOf5": 4.5,
    "reviewCount": 1609,
    "program": "B.Ed",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 21,800 Total Fees",
    "feeLakhs": 21800,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/mcom.jpg",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "cie-course-1",
        "name": "BA-B.Ed Integrated",
        "subtitle": "4-Year Dual",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "NCTE-approved dual undergraduate degree preparing modern K-12 educators.",
        "image": "./images/loc/pune.webp",
        "annualFee": "₹ 46,32,50,000",
        "totalFee": "₹ 18530.00 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "cie-course-2",
        "name": "B.Ed Pedagogy",
        "subtitle": "Teaching Practice",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Practicum-rich degree integrating classroom instruction and assessment design.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 1,14,45,00,000",
        "totalFee": "₹ 22890.00 L",
        "eligibility": "Graduation 50% + Entrance"
      },
      {
        "id": "cie-course-3",
        "name": "M.Ed Leadership",
        "subtitle": "EdTech & Policy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A+",
        "desc": "Graduate program for academic directors, curriculum designers, and principals.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 1,19,90,00,000",
        "totalFee": "₹ 23980.00 L",
        "eligibility": "B.Ed / B.El.Ed 55%"
      },
      {
        "id": "cie-course-4",
        "name": "Ph.D. Education",
        "subtitle": "Doctoral Study",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral inquiry in learning sciences, EdTech pedagogy, and educational equity.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 28,20,37,500",
        "totalFee": "₹ 11281.50 L",
        "eligibility": "M.Ed / MA + NET / Entrance"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 40,
        "ctc": 38.6
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 43.2
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 36.6
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 30.7
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "BA-B.Ed Integrated · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at CIE combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "M.Ed Leadership · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "B.Ed Pedagogy · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Central Institute of Education [CIE], DU recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Central Institute of Education [CIE], DU (CIE) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 72,66,66,667 / year (flagship B.Ed fee: ₹ 21,800 Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at CIE New Delhi?",
        "a": "In recent placement drives, CIE achieved a 93% placement rate with an average package of ₹ 32.7 LPA and a highest package reaching ₹ 76.8 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 158-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Central Institute of Education [CIE], DU, established in 2010 in New Delhi, Delhi NCR, is a premier private / deemed university recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Ed across a 158-acre smart campus with 1056+ dedicated faculty and 14,780+ learners, the institution consistently achieves a 93% placement record with strong industry partnerships."
  },
  {
    "id": 38,
    "slug": "jmi",
    "stream": "Education",
    "initials": "JMI",
    "accent": "#0f766e",
    "name": "Jamia Millia Islamia [JMI]",
    "institutionType": "Public / Autonomous Institute",
    "category": "Education",
    "established": 1995,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "177 Acres",
    "totalStudents": "15,120+",
    "totalStudentsNum": 15120,
    "totalFaculty": "1008+",
    "totalFacultyNum": 1008,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 47,33,33,333 / year",
    "placementRate": 96,
    "avgCtcLpa": 30.6,
    "highestCtcLpa": 71.9,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Jamia%20Millia%20Islamia%20%5BJMI%5D%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.jmi.edu.in",
    "email": "admissions@jmi.edu.in",
    "phone": "+91 11 2659 1646",
    "altPhone": "+91 98110 21102",
    "rating": "9.0/10",
    "ratingScore": 9,
    "ratingOutOf5": 4.5,
    "reviewCount": 1646,
    "program": "B.Ed",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 14,200 Total Fees",
    "feeLakhs": 14200,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/mcom.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "jmi-course-1",
        "name": "BA-B.Ed Integrated",
        "subtitle": "4-Year Dual",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "NCTE-approved dual undergraduate degree preparing modern K-12 educators.",
        "image": "./images/loc/pune.webp",
        "annualFee": "₹ 30,17,50,000",
        "totalFee": "₹ 12070.00 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "jmi-course-2",
        "name": "B.Ed Pedagogy",
        "subtitle": "Teaching Practice",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Practicum-rich degree integrating classroom instruction and assessment design.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 74,55,00,000",
        "totalFee": "₹ 14910.00 L",
        "eligibility": "Graduation 50% + Entrance"
      },
      {
        "id": "jmi-course-3",
        "name": "M.Ed Leadership",
        "subtitle": "EdTech & Policy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Graduate program for academic directors, curriculum designers, and principals.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 78,10,00,000",
        "totalFee": "₹ 15620.00 L",
        "eligibility": "B.Ed / B.El.Ed 55%"
      },
      {
        "id": "jmi-course-4",
        "name": "Ph.D. Education",
        "subtitle": "Doctoral Study",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral inquiry in learning sciences, EdTech pedagogy, and educational equity.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 18,37,12,500",
        "totalFee": "₹ 7348.50 L",
        "eligibility": "M.Ed / MA + NET / Entrance"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 41,
        "ctc": 36.1
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 40.4
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 34.3
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 28.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "BA-B.Ed Integrated · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at JMI combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "M.Ed Leadership · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "B.Ed Pedagogy · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Jamia Millia Islamia [JMI] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Jamia Millia Islamia [JMI] (JMI) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 47,33,33,333 / year (flagship B.Ed fee: ₹ 14,200 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at JMI New Delhi?",
        "a": "In recent placement drives, JMI achieved a 96% placement rate with an average package of ₹ 30.6 LPA and a highest package reaching ₹ 71.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 177-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Jamia Millia Islamia [JMI], established in 1995 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Ed across a 177-acre smart campus with 1008+ dedicated faculty and 15,120+ learners, the institution consistently achieves a 96% placement record with strong industry partnerships."
  },
  {
    "id": 39,
    "slug": "rie",
    "stream": "Education",
    "initials": "RIE",
    "accent": "#1d4ed8",
    "name": "Regional Institute of Education [NCERT]",
    "institutionType": "Private / Deemed University",
    "category": "Education",
    "established": 2016,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "196 Acres",
    "totalStudents": "15,460+",
    "totalStudentsNum": 15460,
    "totalFaculty": "966+",
    "totalFacultyNum": 966,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 1,21,66,66,667 / year",
    "placementRate": 86,
    "avgCtcLpa": 31.6,
    "highestCtcLpa": 74.3,
    "roiMultiple": 0,
    "location": "Ajmer, Rajasthan",
    "country": "India",
    "city": "Ajmer",
    "district": "Ajmer Urban",
    "state": "Rajasthan",
    "address": "Academic Block & Institutional Campus Road, Ajmer, Rajasthan",
    "pinCode": "158009",
    "mapsUrl": "https://maps.google.com/?q=Regional%20Institute%20of%20Education%20%5BNCERT%5D%2C%20Ajmer%2C%20Rajasthan",
    "website": "https://www.rie.edu.in",
    "email": "admissions@rie.edu.in",
    "phone": "+91 11 2659 1663",
    "altPhone": "+91 98110 21131",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 1683,
    "program": "B.Sc B.Ed Integrated",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 36,500 Total Fees",
    "feeLakhs": 36500,
    "image": "./images/courses/mcom.jpg",
    "gallery": [
      "./images/courses/mcom.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "rie-course-1",
        "name": "BA-B.Ed Integrated",
        "subtitle": "4-Year Dual",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "NCTE-approved dual undergraduate degree preparing modern K-12 educators.",
        "image": "./images/loc/pune.webp",
        "annualFee": "₹ 77,56,25,000",
        "totalFee": "₹ 31025.00 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "rie-course-2",
        "name": "B.Ed Pedagogy",
        "subtitle": "Teaching Practice",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Practicum-rich degree integrating classroom instruction and assessment design.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 1,91,62,50,000",
        "totalFee": "₹ 38325.00 L",
        "eligibility": "Graduation 50% + Entrance"
      },
      {
        "id": "rie-course-3",
        "name": "M.Ed Leadership",
        "subtitle": "EdTech & Policy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A+",
        "desc": "Graduate program for academic directors, curriculum designers, and principals.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 2,00,75,00,000",
        "totalFee": "₹ 40150.00 L",
        "eligibility": "B.Ed / B.El.Ed 55%"
      },
      {
        "id": "rie-course-4",
        "name": "Ph.D. Education",
        "subtitle": "Doctoral Study",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral inquiry in learning sciences, EdTech pedagogy, and educational equity.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 47,22,18,750",
        "totalFee": "₹ 18888.75 L",
        "eligibility": "M.Ed / MA + NET / Entrance"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 42,
        "ctc": 37.3
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 41.7
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 35.4
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 29.7
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "BA-B.Ed Integrated · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at RIE combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Ajmer."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "M.Ed Leadership · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Ajmer. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "B.Ed Pedagogy · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Regional Institute of Education [NCERT] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Regional Institute of Education [NCERT] (RIE) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 1,21,66,66,667 / year (flagship B.Sc B.Ed Integrated fee: ₹ 36,500 Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at RIE Ajmer?",
        "a": "In recent placement drives, RIE achieved a 86% placement rate with an average package of ₹ 31.6 LPA and a highest package reaching ₹ 74.3 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 196-acre Ajmer campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Regional Institute of Education [NCERT], established in 2016 in Ajmer, Rajasthan, is a premier private / deemed university recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc B.Ed Integrated across a 196-acre smart campus with 966+ dedicated faculty and 15,460+ learners, the institution consistently achieves a 86% placement record with strong industry partnerships."
  },
  {
    "id": 40,
    "slug": "bhu",
    "stream": "Education",
    "initials": "BHU",
    "accent": "#b91c1c",
    "name": "Banaras Hindu University [BHU]",
    "institutionType": "Public / Autonomous Institute",
    "category": "Education",
    "established": 1964,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "215 Acres",
    "totalStudents": "15,800+",
    "totalStudentsNum": 15800,
    "totalFaculty": "929+",
    "totalFacultyNum": 929,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 63,00,00,000 / year",
    "placementRate": 89,
    "avgCtcLpa": 27.6,
    "highestCtcLpa": 64.9,
    "roiMultiple": 0,
    "location": "Varanasi, Uttar Pradesh",
    "country": "India",
    "city": "Varanasi",
    "district": "Varanasi Urban",
    "state": "Uttar Pradesh",
    "address": "Academic Block & Institutional Campus Road, Varanasi, Uttar Pradesh",
    "pinCode": "221005",
    "mapsUrl": "https://maps.google.com/?q=Banaras%20Hindu%20University%20%5BBHU%5D%2C%20Varanasi%2C%20Uttar%20Pradesh",
    "website": "https://www.bhu.edu.in",
    "email": "admissions@bhu.edu.in",
    "phone": "+91 11 2659 1680",
    "altPhone": "+91 98110 21160",
    "rating": "9.0/10",
    "ratingScore": 9,
    "ratingOutOf5": 4.5,
    "reviewCount": 240,
    "program": "B.Ed",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 18,900 Total Fees",
    "feeLakhs": 18900,
    "image": "./images/loc/luckhnow.webp",
    "gallery": [
      "./images/loc/luckhnow.webp",
      "./images/courses/mcom.jpg",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "bhu-course-1",
        "name": "BA-B.Ed Integrated",
        "subtitle": "4-Year Dual",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "NCTE-approved dual undergraduate degree preparing modern K-12 educators.",
        "image": "./images/loc/pune.webp",
        "annualFee": "₹ 40,16,25,000",
        "totalFee": "₹ 16065.00 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "bhu-course-2",
        "name": "B.Ed Pedagogy",
        "subtitle": "Teaching Practice",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Practicum-rich degree integrating classroom instruction and assessment design.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 99,22,50,000",
        "totalFee": "₹ 19845.00 L",
        "eligibility": "Graduation 50% + Entrance"
      },
      {
        "id": "bhu-course-3",
        "name": "M.Ed Leadership",
        "subtitle": "EdTech & Policy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Graduate program for academic directors, curriculum designers, and principals.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 1,03,95,00,000",
        "totalFee": "₹ 20790.00 L",
        "eligibility": "B.Ed / B.El.Ed 55%"
      },
      {
        "id": "bhu-course-4",
        "name": "Ph.D. Education",
        "subtitle": "Doctoral Study",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral inquiry in learning sciences, EdTech pedagogy, and educational equity.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 24,45,18,750",
        "totalFee": "₹ 9780.75 L",
        "eligibility": "M.Ed / MA + NET / Entrance"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 43,
        "ctc": 32.6
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 36.4
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 30.9
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 25.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "BA-B.Ed Integrated · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at BHU combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Varanasi."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "M.Ed Leadership · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Varanasi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "B.Ed Pedagogy · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Banaras Hindu University [BHU] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Banaras Hindu University [BHU] (BHU) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 63,00,00,000 / year (flagship B.Ed fee: ₹ 18,900 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at BHU Varanasi?",
        "a": "In recent placement drives, BHU achieved a 89% placement rate with an average package of ₹ 27.6 LPA and a highest package reaching ₹ 64.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 215-acre Varanasi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Banaras Hindu University [BHU], established in 1964 in Varanasi, Uttar Pradesh, is a premier public / autonomous institute recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Ed across a 215-acre smart campus with 929+ dedicated faculty and 15,800+ learners, the institution consistently achieves a 89% placement record with strong industry partnerships."
  },
  {
    "id": 41,
    "slug": "lpu",
    "stream": "Education",
    "initials": "LPU",
    "accent": "#c2410c",
    "name": "Lovely Professional University [LPU]",
    "institutionType": "Public / Autonomous Institute",
    "category": "Education",
    "established": 1971,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "234 Acres",
    "totalStudents": "16,140+",
    "totalStudentsNum": 16140,
    "totalFaculty": "897+",
    "totalFacultyNum": 897,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 53,333 / year",
    "placementRate": 92,
    "avgCtcLpa": 10.6,
    "highestCtcLpa": 24.9,
    "roiMultiple": 6.6,
    "location": "Jalandhar, Punjab",
    "country": "India",
    "city": "Jalandhar",
    "district": "Jalandhar Urban",
    "state": "Punjab",
    "address": "Academic Block & Institutional Campus Road, Jalandhar, Punjab",
    "pinCode": "160471",
    "mapsUrl": "https://maps.google.com/?q=Lovely%20Professional%20University%20%5BLPU%5D%2C%20Jalandhar%2C%20Punjab",
    "website": "https://www.lpu.edu.in",
    "email": "admissions@lpu.edu.in",
    "phone": "+91 11 2659 1697",
    "altPhone": "+91 98110 21189",
    "rating": "8.6/10",
    "ratingScore": 8.6,
    "ratingOutOf5": 4.3,
    "reviewCount": 277,
    "program": "B.Ed",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.60 L Total Fees",
    "feeLakhs": 1.6,
    "image": "./images/loc/chandigarh.webp",
    "gallery": [
      "./images/loc/chandigarh.webp",
      "./images/courses/mcom.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "lpu-course-1",
        "name": "BA-B.Ed Integrated",
        "subtitle": "4-Year Dual",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "NCTE-approved dual undergraduate degree preparing modern K-12 educators.",
        "image": "./images/loc/pune.webp",
        "annualFee": "₹ 34,000",
        "totalFee": "₹ 1.36 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "lpu-course-2",
        "name": "B.Ed Pedagogy",
        "subtitle": "Teaching Practice",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Practicum-rich degree integrating classroom instruction and assessment design.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 84,000",
        "totalFee": "₹ 1.68 L",
        "eligibility": "Graduation 50% + Entrance"
      },
      {
        "id": "lpu-course-3",
        "name": "M.Ed Leadership",
        "subtitle": "EdTech & Policy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A+",
        "desc": "Graduate program for academic directors, curriculum designers, and principals.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 88,000",
        "totalFee": "₹ 1.76 L",
        "eligibility": "B.Ed / B.El.Ed 55%"
      },
      {
        "id": "lpu-course-4",
        "name": "Ph.D. Education",
        "subtitle": "Doctoral Study",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral inquiry in learning sciences, EdTech pedagogy, and educational equity.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 20,750",
        "totalFee": "₹ 83,000",
        "eligibility": "M.Ed / MA + NET / Entrance"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 44,
        "ctc": 12.5
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 14
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 11.9
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 10
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "BA-B.Ed Integrated · Batch 2025",
        "rating": 4.5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at LPU combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Jalandhar."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "M.Ed Leadership · Alumni 2024",
        "rating": 4.2,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Jalandhar. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.3,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "B.Ed Pedagogy · Batch 2024",
        "rating": 4.4,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.3,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Lovely Professional University [LPU] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Lovely Professional University [LPU] (LPU) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 53,333 / year (flagship B.Ed fee: ₹ 1.60 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at LPU Jalandhar?",
        "a": "In recent placement drives, LPU achieved a 92% placement rate with an average package of ₹ 10.6 LPA and a highest package reaching ₹ 24.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 234-acre Jalandhar campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Lovely Professional University [LPU], established in 1971 in Jalandhar, Punjab, is a premier public / autonomous institute recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Ed across a 234-acre smart campus with 897+ dedicated faculty and 16,140+ learners, the institution consistently achieves a 92% placement record with strong industry partnerships."
  },
  {
    "id": 42,
    "slug": "amity",
    "stream": "Education",
    "initials": "AMITY",
    "accent": "#1e40af",
    "name": "Amity Institute of Education",
    "institutionType": "Private / Deemed University",
    "category": "Education",
    "established": 2001,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "253 Acres",
    "totalStudents": "16,480+",
    "totalStudentsNum": 16480,
    "totalFaculty": "1268+",
    "totalFacultyNum": 1268,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 80,000 / year",
    "placementRate": 95,
    "avgCtcLpa": 11.6,
    "highestCtcLpa": 27.3,
    "roiMultiple": 4.8,
    "location": "Noida, Uttar Pradesh",
    "country": "India",
    "city": "Noida",
    "district": "Noida Urban",
    "state": "Uttar Pradesh",
    "address": "Academic Block & Institutional Campus Road, Noida, Uttar Pradesh",
    "pinCode": "201301",
    "mapsUrl": "https://maps.google.com/?q=Amity%20Institute%20of%20Education%2C%20Noida%2C%20Uttar%20Pradesh",
    "website": "https://www.amity.edu.in",
    "email": "admissions@amity.edu.in",
    "phone": "+91 11 2659 1714",
    "altPhone": "+91 98110 21218",
    "rating": "8.5/10",
    "ratingScore": 8.5,
    "ratingOutOf5": 4.3,
    "reviewCount": 314,
    "program": "B.Ed",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 2.40 L Total Fees",
    "feeLakhs": 2.4,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/mcom.jpg",
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "amity-course-1",
        "name": "BA-B.Ed Integrated",
        "subtitle": "4-Year Dual",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "NCTE-approved dual undergraduate degree preparing modern K-12 educators.",
        "image": "./images/loc/pune.webp",
        "annualFee": "₹ 51,000",
        "totalFee": "₹ 2.04 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "amity-course-2",
        "name": "B.Ed Pedagogy",
        "subtitle": "Teaching Practice",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Practicum-rich degree integrating classroom instruction and assessment design.",
        "image": "./images/courses/bba.jpg",
        "annualFee": "₹ 1,26,000",
        "totalFee": "₹ 2.52 L",
        "eligibility": "Graduation 50% + Entrance"
      },
      {
        "id": "amity-course-3",
        "name": "M.Ed Leadership",
        "subtitle": "EdTech & Policy",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Hybrid",
        "accreditation": "NAAC A++",
        "desc": "Graduate program for academic directors, curriculum designers, and principals.",
        "image": "./images/courses/mcom.jpg",
        "annualFee": "₹ 1,32,000",
        "totalFee": "₹ 2.64 L",
        "eligibility": "B.Ed / B.El.Ed 55%"
      },
      {
        "id": "amity-course-4",
        "name": "Ph.D. Education",
        "subtitle": "Doctoral Study",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral inquiry in learning sciences, EdTech pedagogy, and educational equity.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 31,000",
        "totalFee": "₹ 1.24 L",
        "eligibility": "M.Ed / MA + NET / Entrance"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 38,
        "ctc": 13.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 15.3
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 13
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 10.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "BA-B.Ed Integrated · Batch 2025",
        "rating": 4.5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at AMITY combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Noida."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "M.Ed Leadership · Alumni 2024",
        "rating": 4.2,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Noida. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.3,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "B.Ed Pedagogy · Batch 2024",
        "rating": 4.4,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.3,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Amity Institute of Education recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Amity Institute of Education (AMITY) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 80,000 / year (flagship B.Ed fee: ₹ 2.40 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at AMITY Noida?",
        "a": "In recent placement drives, AMITY achieved a 95% placement rate with an average package of ₹ 11.6 LPA and a highest package reaching ₹ 27.3 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 253-acre Noida campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Amity Institute of Education, established in 2001 in Noida, Uttar Pradesh, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Ed across a 253-acre smart campus with 1268+ dedicated faculty and 16,480+ learners, the institution consistently achieves a 95% placement record with strong industry partnerships."
  },
  {
    "id": 43,
    "slug": "jamia",
    "stream": "Pharmacy",
    "initials": "JAMIA",
    "accent": "#0f766e",
    "name": "Jamia Hamdard University",
    "institutionType": "Private / Deemed University",
    "category": "Pharmacy",
    "established": 2004,
    "affiliation": "PCI & AICTE",
    "accreditation": "NAAC A+",
    "campusArea": "272 Acres",
    "totalStudents": "2,320+",
    "totalStudentsNum": 2320,
    "totalFaculty": "166+",
    "totalFacultyNum": 166,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 1,80,000 / year",
    "placementRate": 98,
    "avgCtcLpa": 15.7,
    "highestCtcLpa": 36.9,
    "roiMultiple": 2.9,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Jamia%20Hamdard%20University%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.jamia.edu.in",
    "email": "admissions@jamia.edu.in",
    "phone": "+91 11 2659 1731",
    "altPhone": "+91 98110 21247",
    "rating": "9.2/10",
    "ratingScore": 9.2,
    "ratingOutOf5": 4.6,
    "reviewCount": 351,
    "program": "B.Pharm",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 5.40 L Total Fees",
    "feeLakhs": 5.4,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/datascience.jpg",
      "./images/courses/btech.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "jamia-course-1",
        "name": "B.Pharm",
        "subtitle": "Clinical Pharma",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "PCI-approved curriculum in pharmacology, medicinal chemistry, and formulations.",
        "image": "./images/loc/hyderabad.webp",
        "annualFee": "₹ 1,14,750",
        "totalFee": "₹ 4.59 L",
        "eligibility": "10+2 PCB/PCM 50%"
      },
      {
        "id": "jamia-course-2",
        "name": "M.Pharm Clinical",
        "subtitle": "Drug Research",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Graduate laboratory specialization in pharmaceutics and clinical trials.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 2,83,500",
        "totalFee": "₹ 5.67 L",
        "eligibility": "B.Pharm + GPAT"
      },
      {
        "id": "jamia-course-3",
        "name": "Pharm.D",
        "subtitle": "Doctor of Pharmacy",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "6 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Integrated clinical doctoral degree with dedicated hospital ward rounds.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 44,500",
        "totalFee": "₹ 2.67 L",
        "eligibility": "10+2 PCB / D.Pharm"
      },
      {
        "id": "jamia-course-4",
        "name": "Ph.D. Pharma",
        "subtitle": "Drug Discovery",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Translational doctoral research in regulatory toxicology and molecular therapeutics.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 69,750",
        "totalFee": "₹ 2.79 L",
        "eligibility": "M.Pharm + GPAT / SRF"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 39,
        "ctc": 18.5
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 20.7
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 17.6
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 14.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "B.Pharm · Batch 2025",
        "rating": 4.8,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at JAMIA combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Pharm.D · Alumni 2024",
        "rating": 4.5,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.6,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "M.Pharm Clinical · Batch 2024",
        "rating": 4.7,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.6,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.8,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Jamia Hamdard University recognized by PCI & AICTE and NAAC?",
        "a": "Yes, Jamia Hamdard University (JAMIA) holds NAAC A+ accreditation and recognized PCI & AICTE approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 1,80,000 / year (flagship B.Pharm fee: ₹ 5.40 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at JAMIA New Delhi?",
        "a": "In recent placement drives, JAMIA achieved a 98% placement rate with an average package of ₹ 15.7 LPA and a highest package reaching ₹ 36.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 272-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Jamia Hamdard University, established in 2004 in New Delhi, Delhi NCR, is a premier private / deemed university recognized with NAAC A+ accreditation and PCI & AICTE approvals. Offering flagship UG, PG, and Doctoral programs in B.Pharm across a 272-acre smart campus with 166+ dedicated faculty and 2,320+ learners, the institution consistently achieves a 98% placement record with strong industry partnerships."
  },
  {
    "id": 44,
    "slug": "niper",
    "stream": "Pharmacy",
    "initials": "NIPER",
    "accent": "#1e3a8a",
    "name": "NIPER Mohali - National Institute of Pharmaceutical",
    "institutionType": "Private / Deemed University",
    "category": "Pharmacy",
    "established": 2007,
    "affiliation": "PCI & AICTE",
    "accreditation": "NAAC A++",
    "campusArea": "291 Acres",
    "totalStudents": "2,660+",
    "totalStudentsNum": 2660,
    "totalFaculty": "177+",
    "totalFacultyNum": 177,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 66,000 / year",
    "placementRate": 88,
    "avgCtcLpa": 13.6,
    "highestCtcLpa": 32,
    "roiMultiple": 6.9,
    "location": "Mohali, Punjab",
    "country": "India",
    "city": "Mohali",
    "district": "Mohali Urban",
    "state": "Punjab",
    "address": "Academic Block & Institutional Campus Road, Mohali, Punjab",
    "pinCode": "140413",
    "mapsUrl": "https://maps.google.com/?q=NIPER%20Mohali%20-%20National%20Institute%20of%20Pharmaceutical%2C%20Mohali%2C%20Punjab",
    "website": "https://www.niper.edu.in",
    "email": "admissions@niper.edu.in",
    "phone": "+91 11 2659 1748",
    "altPhone": "+91 98110 21276",
    "rating": "9.3/10",
    "ratingScore": 9.3,
    "ratingOutOf5": 4.7,
    "reviewCount": 388,
    "program": "M.Pharm",
    "degreeLevel": "Postgraduate",
    "fee": "₹ 1.98 L Total Fees",
    "feeLakhs": 1.98,
    "image": "./images/loc/chandigarh.webp",
    "gallery": [
      "./images/loc/chandigarh.webp",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/delhi.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "niper-course-1",
        "name": "B.Pharm",
        "subtitle": "Clinical Pharma",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "PCI-approved curriculum in pharmacology, medicinal chemistry, and formulations.",
        "image": "./images/loc/hyderabad.webp",
        "annualFee": "₹ 42,000",
        "totalFee": "₹ 1.68 L",
        "eligibility": "10+2 PCB/PCM 50%"
      },
      {
        "id": "niper-course-2",
        "name": "M.Pharm Clinical",
        "subtitle": "Drug Research",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Graduate laboratory specialization in pharmaceutics and clinical trials.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,04,000",
        "totalFee": "₹ 2.08 L",
        "eligibility": "B.Pharm + GPAT"
      },
      {
        "id": "niper-course-3",
        "name": "Pharm.D",
        "subtitle": "Doctor of Pharmacy",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "6 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Integrated clinical doctoral degree with dedicated hospital ward rounds.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 16,333",
        "totalFee": "₹ 98,000",
        "eligibility": "10+2 PCB / D.Pharm"
      },
      {
        "id": "niper-course-4",
        "name": "Ph.D. Pharma",
        "subtitle": "Drug Discovery",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Translational doctoral research in regulatory toxicology and molecular therapeutics.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 25,500",
        "totalFee": "₹ 1.02 L",
        "eligibility": "M.Pharm + GPAT / SRF"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 40,
        "ctc": 16
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 18
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 15.2
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 12.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "B.Pharm · Batch 2025",
        "rating": 4.9,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at NIPER combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Mohali."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Pharm.D · Alumni 2024",
        "rating": 4.6,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Mohali. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.7,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "M.Pharm Clinical · Batch 2024",
        "rating": 4.8,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.7,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.9,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is NIPER Mohali - National Institute of Pharmaceutical recognized by PCI & AICTE and NAAC?",
        "a": "Yes, NIPER Mohali - National Institute of Pharmaceutical (NIPER) holds NAAC A++ accreditation and recognized PCI & AICTE approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 66,000 / year (flagship M.Pharm fee: ₹ 1.98 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at NIPER Mohali?",
        "a": "In recent placement drives, NIPER achieved a 88% placement rate with an average package of ₹ 13.6 LPA and a highest package reaching ₹ 32 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 291-acre Mohali campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "NIPER Mohali - National Institute of Pharmaceutical, established in 2007 in Mohali, Punjab, is a premier private / deemed university recognized with NAAC A++ accreditation and PCI & AICTE approvals. Offering flagship UG, PG, and Doctoral programs in M.Pharm across a 291-acre smart campus with 177+ dedicated faculty and 2,660+ learners, the institution consistently achieves a 88% placement record with strong industry partnerships."
  },
  {
    "id": 45,
    "slug": "ict",
    "stream": "Pharmacy",
    "initials": "ICT",
    "accent": "#1d4ed8",
    "name": "Institute of Chemical Technology [ICT]",
    "institutionType": "Private / Deemed University",
    "category": "Pharmacy",
    "established": 2010,
    "affiliation": "PCI & AICTE",
    "accreditation": "NAAC A+",
    "campusArea": "310 Acres",
    "totalStudents": "3,000+",
    "totalStudentsNum": 3000,
    "totalFaculty": "188+",
    "totalFacultyNum": 188,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 1,14,000 / year",
    "placementRate": 91,
    "avgCtcLpa": 9.6,
    "highestCtcLpa": 22.6,
    "roiMultiple": 2.8,
    "location": "Mumbai, Maharashtra",
    "country": "India",
    "city": "Mumbai",
    "district": "Mumbai Urban",
    "state": "Maharashtra",
    "address": "Academic Block & Institutional Campus Road, Mumbai, Maharashtra",
    "pinCode": "400058",
    "mapsUrl": "https://maps.google.com/?q=Institute%20of%20Chemical%20Technology%20%5BICT%5D%2C%20Mumbai%2C%20Maharashtra",
    "website": "https://www.ict.edu.in",
    "email": "admissions@ict.edu.in",
    "phone": "+91 11 2659 1765",
    "altPhone": "+91 98110 21305",
    "rating": "9.1/10",
    "ratingScore": 9.1,
    "ratingOutOf5": 4.5,
    "reviewCount": 425,
    "program": "B.Pharm",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 3.42 L Total Fees",
    "feeLakhs": 3.42,
    "image": "./images/loc/mumbai.webp",
    "gallery": [
      "./images/loc/mumbai.webp",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/delhi.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "ict-course-1",
        "name": "B.Pharm",
        "subtitle": "Clinical Pharma",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "PCI-approved curriculum in pharmacology, medicinal chemistry, and formulations.",
        "image": "./images/loc/hyderabad.webp",
        "annualFee": "₹ 72,750",
        "totalFee": "₹ 2.91 L",
        "eligibility": "10+2 PCB/PCM 50%"
      },
      {
        "id": "ict-course-2",
        "name": "M.Pharm Clinical",
        "subtitle": "Drug Research",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Graduate laboratory specialization in pharmaceutics and clinical trials.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,79,500",
        "totalFee": "₹ 3.59 L",
        "eligibility": "B.Pharm + GPAT"
      },
      {
        "id": "ict-course-3",
        "name": "Pharm.D",
        "subtitle": "Doctor of Pharmacy",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "6 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Integrated clinical doctoral degree with dedicated hospital ward rounds.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 28,167",
        "totalFee": "₹ 1.69 L",
        "eligibility": "10+2 PCB / D.Pharm"
      },
      {
        "id": "ict-course-4",
        "name": "Ph.D. Pharma",
        "subtitle": "Drug Discovery",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Translational doctoral research in regulatory toxicology and molecular therapeutics.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 44,250",
        "totalFee": "₹ 1.77 L",
        "eligibility": "M.Pharm + GPAT / SRF"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 41,
        "ctc": 11.3
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 12.7
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 10.8
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "B.Pharm · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at ICT combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Mumbai."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Pharm.D · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Mumbai. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "M.Pharm Clinical · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Institute of Chemical Technology [ICT] recognized by PCI & AICTE and NAAC?",
        "a": "Yes, Institute of Chemical Technology [ICT] (ICT) holds NAAC A+ accreditation and recognized PCI & AICTE approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 1,14,000 / year (flagship B.Pharm fee: ₹ 3.42 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at ICT Mumbai?",
        "a": "In recent placement drives, ICT achieved a 91% placement rate with an average package of ₹ 9.6 LPA and a highest package reaching ₹ 22.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 310-acre Mumbai campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Institute of Chemical Technology [ICT], established in 2010 in Mumbai, Maharashtra, is a premier private / deemed university recognized with NAAC A+ accreditation and PCI & AICTE approvals. Offering flagship UG, PG, and Doctoral programs in B.Pharm across a 310-acre smart campus with 188+ dedicated faculty and 3,000+ learners, the institution consistently achieves a 91% placement record with strong industry partnerships."
  },
  {
    "id": 46,
    "slug": "mcops",
    "stream": "Pharmacy",
    "initials": "MCOPS",
    "accent": "#b91c1c",
    "name": "Manipal College of Pharmaceutical Sciences",
    "institutionType": "Private / Deemed University",
    "category": "Pharmacy",
    "established": 2013,
    "affiliation": "PCI & AICTE",
    "accreditation": "NAAC A++",
    "campusArea": "39 Acres",
    "totalStudents": "3,340+",
    "totalStudentsNum": 3340,
    "totalFaculty": "196+",
    "totalFacultyNum": 196,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 3,73,333 / year",
    "placementRate": 94,
    "avgCtcLpa": 10.6,
    "highestCtcLpa": 24.9,
    "roiMultiple": 0.9,
    "location": "Manipal, Karnataka",
    "country": "India",
    "city": "Manipal",
    "district": "Manipal Urban",
    "state": "Karnataka",
    "address": "Academic Block & Institutional Campus Road, Manipal, Karnataka",
    "pinCode": "576104",
    "mapsUrl": "https://maps.google.com/?q=Manipal%20College%20of%20Pharmaceutical%20Sciences%2C%20Manipal%2C%20Karnataka",
    "website": "https://www.mcops.edu.in",
    "email": "admissions@mcops.edu.in",
    "phone": "+91 11 2659 1782",
    "altPhone": "+91 98110 21334",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 462,
    "program": "B.Pharm",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 11.20 L Total Fees",
    "feeLakhs": 11.2,
    "image": "./images/courses/datascience.jpg",
    "gallery": [
      "./images/courses/datascience.jpg",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "mcops-course-1",
        "name": "B.Pharm",
        "subtitle": "Clinical Pharma",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "PCI-approved curriculum in pharmacology, medicinal chemistry, and formulations.",
        "image": "./images/loc/hyderabad.webp",
        "annualFee": "₹ 2,38,000",
        "totalFee": "₹ 9.52 L",
        "eligibility": "10+2 PCB/PCM 50%"
      },
      {
        "id": "mcops-course-2",
        "name": "M.Pharm Clinical",
        "subtitle": "Drug Research",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Graduate laboratory specialization in pharmaceutics and clinical trials.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 5,88,000",
        "totalFee": "₹ 11.76 L",
        "eligibility": "B.Pharm + GPAT"
      },
      {
        "id": "mcops-course-3",
        "name": "Pharm.D",
        "subtitle": "Doctor of Pharmacy",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "6 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Integrated clinical doctoral degree with dedicated hospital ward rounds.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 92,333",
        "totalFee": "₹ 5.54 L",
        "eligibility": "10+2 PCB / D.Pharm"
      },
      {
        "id": "mcops-course-4",
        "name": "Ph.D. Pharma",
        "subtitle": "Drug Discovery",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Translational doctoral research in regulatory toxicology and molecular therapeutics.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 1,45,000",
        "totalFee": "₹ 5.80 L",
        "eligibility": "M.Pharm + GPAT / SRF"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 42,
        "ctc": 12.5
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 14
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 11.9
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 10
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "B.Pharm · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at MCOPS combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Manipal."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Pharm.D · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Manipal. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "M.Pharm Clinical · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Manipal College of Pharmaceutical Sciences recognized by PCI & AICTE and NAAC?",
        "a": "Yes, Manipal College of Pharmaceutical Sciences (MCOPS) holds NAAC A++ accreditation and recognized PCI & AICTE approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 3,73,333 / year (flagship B.Pharm fee: ₹ 11.20 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at MCOPS Manipal?",
        "a": "In recent placement drives, MCOPS achieved a 94% placement rate with an average package of ₹ 10.6 LPA and a highest package reaching ₹ 24.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 39-acre Manipal campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Manipal College of Pharmaceutical Sciences, established in 2013 in Manipal, Karnataka, is a premier private / deemed university recognized with NAAC A++ accreditation and PCI & AICTE approvals. Offering flagship UG, PG, and Doctoral programs in B.Pharm across a 39-acre smart campus with 196+ dedicated faculty and 3,340+ learners, the institution consistently achieves a 94% placement record with strong industry partnerships."
  },
  {
    "id": 47,
    "slug": "bits",
    "stream": "Pharmacy",
    "initials": "BITS",
    "accent": "#1e40af",
    "name": "BITS Pilani - Department of Pharmacy",
    "institutionType": "Private / Deemed University",
    "category": "Pharmacy",
    "established": 2016,
    "affiliation": "PCI & AICTE",
    "accreditation": "NAAC A+",
    "campusArea": "58 Acres",
    "totalStudents": "3,680+",
    "totalStudentsNum": 3680,
    "totalFaculty": "204+",
    "totalFacultyNum": 204,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 7,26,667 / year",
    "placementRate": 97,
    "avgCtcLpa": 29.6,
    "highestCtcLpa": 69.6,
    "roiMultiple": 1.4,
    "location": "Pilani, Rajasthan",
    "country": "India",
    "city": "Pilani",
    "district": "Pilani Urban",
    "state": "Rajasthan",
    "address": "Academic Block & Institutional Campus Road, Pilani, Rajasthan",
    "pinCode": "167857",
    "mapsUrl": "https://maps.google.com/?q=BITS%20Pilani%20-%20Department%20of%20Pharmacy%2C%20Pilani%2C%20Rajasthan",
    "website": "https://www.bits.edu.in",
    "email": "admissions@bits.edu.in",
    "phone": "+91 11 2659 1799",
    "altPhone": "+91 98110 21363",
    "rating": "9.0/10",
    "ratingScore": 9,
    "ratingOutOf5": 4.5,
    "reviewCount": 499,
    "program": "B.Pharm (Hons)",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 21.80 L Total Fees",
    "feeLakhs": 21.8,
    "image": "./images/loc/jaipur.webp",
    "gallery": [
      "./images/loc/jaipur.webp",
      "./images/courses/datascience.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "bits-course-1",
        "name": "B.Pharm",
        "subtitle": "Clinical Pharma",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "PCI-approved curriculum in pharmacology, medicinal chemistry, and formulations.",
        "image": "./images/loc/hyderabad.webp",
        "annualFee": "₹ 4,63,250",
        "totalFee": "₹ 18.53 L",
        "eligibility": "10+2 PCB/PCM 50%"
      },
      {
        "id": "bits-course-2",
        "name": "M.Pharm Clinical",
        "subtitle": "Drug Research",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Graduate laboratory specialization in pharmaceutics and clinical trials.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 11,44,500",
        "totalFee": "₹ 22.89 L",
        "eligibility": "B.Pharm + GPAT"
      },
      {
        "id": "bits-course-3",
        "name": "Pharm.D",
        "subtitle": "Doctor of Pharmacy",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "6 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Integrated clinical doctoral degree with dedicated hospital ward rounds.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 1,79,833",
        "totalFee": "₹ 10.79 L",
        "eligibility": "10+2 PCB / D.Pharm"
      },
      {
        "id": "bits-course-4",
        "name": "Ph.D. Pharma",
        "subtitle": "Drug Discovery",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Translational doctoral research in regulatory toxicology and molecular therapeutics.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 2,82,000",
        "totalFee": "₹ 11.28 L",
        "eligibility": "M.Pharm + GPAT / SRF"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 43,
        "ctc": 34.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 39.1
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 33.2
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 27.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "B.Pharm · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at BITS combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Pilani."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Pharm.D · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Pilani. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "M.Pharm Clinical · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is BITS Pilani - Department of Pharmacy recognized by PCI & AICTE and NAAC?",
        "a": "Yes, BITS Pilani - Department of Pharmacy (BITS) holds NAAC A+ accreditation and recognized PCI & AICTE approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 7,26,667 / year (flagship B.Pharm (Hons) fee: ₹ 21.80 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at BITS Pilani?",
        "a": "In recent placement drives, BITS achieved a 97% placement rate with an average package of ₹ 29.6 LPA and a highest package reaching ₹ 69.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 58-acre Pilani campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "BITS Pilani - Department of Pharmacy, established in 2016 in Pilani, Rajasthan, is a premier private / deemed university recognized with NAAC A+ accreditation and PCI & AICTE approvals. Offering flagship UG, PG, and Doctoral programs in B.Pharm (Hons) across a 58-acre smart campus with 204+ dedicated faculty and 3,680+ learners, the institution consistently achieves a 97% placement record with strong industry partnerships."
  },
  {
    "id": 48,
    "slug": "dipsar",
    "stream": "Pharmacy",
    "initials": "DIPSAR",
    "accent": "#111111",
    "name": "Delhi Pharmaceutical Sciences & Research University",
    "institutionType": "Public / Autonomous Institute",
    "category": "Pharmacy",
    "established": 1975,
    "affiliation": "PCI & AICTE",
    "accreditation": "NAAC A++",
    "campusArea": "77 Acres",
    "totalStudents": "4,020+",
    "totalStudentsNum": 4020,
    "totalFaculty": "309+",
    "totalFacultyNum": 309,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 48,000 / year",
    "placementRate": 87,
    "avgCtcLpa": 12.6,
    "highestCtcLpa": 29.6,
    "roiMultiple": 8.8,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Delhi%20Pharmaceutical%20Sciences%20%26%20Research%20University%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.dipsar.edu.in",
    "email": "admissions@dipsar.edu.in",
    "phone": "+91 11 2659 1816",
    "altPhone": "+91 98110 21392",
    "rating": "8.8/10",
    "ratingScore": 8.8,
    "ratingOutOf5": 4.4,
    "reviewCount": 536,
    "program": "B.Pharm",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.44 L Total Fees",
    "feeLakhs": 1.44,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/datascience.jpg",
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "dipsar-course-1",
        "name": "B.Pharm",
        "subtitle": "Clinical Pharma",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "PCI-approved curriculum in pharmacology, medicinal chemistry, and formulations.",
        "image": "./images/loc/hyderabad.webp",
        "annualFee": "₹ 30,500",
        "totalFee": "₹ 1.22 L",
        "eligibility": "10+2 PCB/PCM 50%"
      },
      {
        "id": "dipsar-course-2",
        "name": "M.Pharm Clinical",
        "subtitle": "Drug Research",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Graduate laboratory specialization in pharmaceutics and clinical trials.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 75,500",
        "totalFee": "₹ 1.51 L",
        "eligibility": "B.Pharm + GPAT"
      },
      {
        "id": "dipsar-course-3",
        "name": "Pharm.D",
        "subtitle": "Doctor of Pharmacy",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "6 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Integrated clinical doctoral degree with dedicated hospital ward rounds.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 11,833",
        "totalFee": "₹ 71,000",
        "eligibility": "10+2 PCB / D.Pharm"
      },
      {
        "id": "dipsar-course-4",
        "name": "Ph.D. Pharma",
        "subtitle": "Drug Discovery",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Translational doctoral research in regulatory toxicology and molecular therapeutics.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 18,750",
        "totalFee": "₹ 75,000",
        "eligibility": "M.Pharm + GPAT / SRF"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 44,
        "ctc": 14.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 16.6
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 14.1
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 11.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "B.Pharm · Batch 2025",
        "rating": 4.6,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at DIPSAR combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Pharm.D · Alumni 2024",
        "rating": 4.3,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.4,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "M.Pharm Clinical · Batch 2024",
        "rating": 4.5,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.4,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.6,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Delhi Pharmaceutical Sciences & Research University recognized by PCI & AICTE and NAAC?",
        "a": "Yes, Delhi Pharmaceutical Sciences & Research University (DIPSAR) holds NAAC A++ accreditation and recognized PCI & AICTE approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 48,000 / year (flagship B.Pharm fee: ₹ 1.44 L Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at DIPSAR New Delhi?",
        "a": "In recent placement drives, DIPSAR achieved a 87% placement rate with an average package of ₹ 12.6 LPA and a highest package reaching ₹ 29.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 77-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Delhi Pharmaceutical Sciences & Research University, established in 1975 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ accreditation and PCI & AICTE approvals. Offering flagship UG, PG, and Doctoral programs in B.Pharm across a 77-acre smart campus with 309+ dedicated faculty and 4,020+ learners, the institution consistently achieves a 87% placement record with strong industry partnerships."
  },
  {
    "id": 49,
    "slug": "aiims",
    "stream": "Paramedical",
    "initials": "AIIMS",
    "accent": "#1d4ed8",
    "name": "AIIMS - Allied & Paramedical Sciences",
    "institutionType": "Public / Autonomous Institute",
    "category": "Paramedical",
    "established": 1982,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++ & IoE",
    "campusArea": "96 Acres",
    "totalStudents": "4,360+",
    "totalStudentsNum": 4360,
    "totalFaculty": "311+",
    "totalFacultyNum": 311,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 14,00,00,000 / year",
    "placementRate": 90,
    "avgCtcLpa": 34.5,
    "highestCtcLpa": 81.1,
    "roiMultiple": 0,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=AIIMS%20-%20Allied%20%26%20Paramedical%20Sciences%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.aiims.edu.in",
    "email": "admissions@aiims.edu.in",
    "phone": "+91 11 2659 1833",
    "altPhone": "+91 98110 21421",
    "rating": "9.5/10",
    "ratingScore": 9.5,
    "ratingOutOf5": 4.8,
    "reviewCount": 573,
    "program": "B.Sc Medical Technology",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 4,200 Total Fees",
    "feeLakhs": 4200,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/pgdm.jpg",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "aiims-course-1",
        "name": "BPT Physiotherapy",
        "subtitle": "Sports & Rehab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Hands-on clinical rehabilitation degree covering orthopedics and neurology.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 7,93,33,333",
        "totalFee": "₹ 3570.00 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "aiims-course-2",
        "name": "B.Sc Allied Tech",
        "subtitle": "Imaging & Lab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Diagnostic radiology, ICU technology, and pathology lab operations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 12,49,50,000",
        "totalFee": "₹ 3748.50 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "aiims-course-3",
        "name": "MPT Masters",
        "subtitle": "Neuro & Cardio",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Postgraduate rehabilitation specialization with intensive hospital residency.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 23,10,00,000",
        "totalFee": "₹ 4620.00 L",
        "eligibility": "BPT + Clinical Internship"
      },
      {
        "id": "aiims-course-4",
        "name": "Ph.D. Allied Health",
        "subtitle": "Rehab Sciences",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++ & IoE",
        "desc": "Doctoral research in biomechanics, assistive robotics, and clinical recovery.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 7,24,50,000",
        "totalFee": "₹ 2173.50 L",
        "eligibility": "MPT / M.Sc Allied Health"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 38,
        "ctc": 40.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 45.5
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 38.6
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 32.4
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 40
    },
    "studentReviews": [
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "BPT Physiotherapy · Batch 2025",
        "rating": 5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at AIIMS combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "MPT Masters · Alumni 2024",
        "rating": 4.7,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.8,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "B.Sc Allied Tech · Batch 2024",
        "rating": 4.9,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.8,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is AIIMS - Allied & Paramedical Sciences recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, AIIMS - Allied & Paramedical Sciences (AIIMS) holds NAAC A++ & IoE accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 14,00,00,000 / year (flagship B.Sc Medical Technology fee: ₹ 4,200 Total Fees). Merit-cum-means scholarships covering up to 40% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at AIIMS New Delhi?",
        "a": "In recent placement drives, AIIMS achieved a 90% placement rate with an average package of ₹ 34.5 LPA and a highest package reaching ₹ 81.1 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 96-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "AIIMS - Allied & Paramedical Sciences, established in 1982 in New Delhi, Delhi NCR, is a premier public / autonomous institute recognized with NAAC A++ & IoE accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc Medical Technology across a 96-acre smart campus with 311+ dedicated faculty and 4,360+ learners, the institution consistently achieves a 90% placement record with strong industry partnerships."
  },
  {
    "id": 50,
    "slug": "pgimer",
    "stream": "Paramedical",
    "initials": "PGIMER",
    "accent": "#1e3a8a",
    "name": "PGIMER - Postgraduate Institute of Medical Education",
    "institutionType": "Private / Deemed University",
    "category": "Paramedical",
    "established": 2001,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "115 Acres",
    "totalStudents": "4,700+",
    "totalStudentsNum": 4700,
    "totalFaculty": "313+",
    "totalFacultyNum": 313,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 62,00,00,000 / year",
    "placementRate": 93,
    "avgCtcLpa": 27.6,
    "highestCtcLpa": 64.9,
    "roiMultiple": 0,
    "location": "Chandigarh",
    "country": "India",
    "city": "Chandigarh",
    "district": "Chandigarh Urban",
    "state": "India",
    "address": "Academic Block & Institutional Campus Road, Chandigarh, India",
    "pinCode": "160014",
    "mapsUrl": "https://maps.google.com/?q=PGIMER%20-%20Postgraduate%20Institute%20of%20Medical%20Education%2C%20Chandigarh",
    "website": "https://www.pgimer.edu.in",
    "email": "admissions@pgimer.edu.in",
    "phone": "+91 11 2659 1850",
    "altPhone": "+91 98110 21450",
    "rating": "9.3/10",
    "ratingScore": 9.3,
    "ratingOutOf5": 4.7,
    "reviewCount": 610,
    "program": "B.Sc Paramedical",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 18,600 Total Fees",
    "feeLakhs": 18600,
    "image": "./images/loc/chandigarh.webp",
    "gallery": [
      "./images/loc/chandigarh.webp",
      "./images/courses/pgdm.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "pgimer-course-1",
        "name": "BPT Physiotherapy",
        "subtitle": "Sports & Rehab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Hands-on clinical rehabilitation degree covering orthopedics and neurology.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 35,13,33,333",
        "totalFee": "₹ 15810.00 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "pgimer-course-2",
        "name": "B.Sc Allied Tech",
        "subtitle": "Imaging & Lab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Diagnostic radiology, ICU technology, and pathology lab operations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 55,33,50,000",
        "totalFee": "₹ 16600.50 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "pgimer-course-3",
        "name": "MPT Masters",
        "subtitle": "Neuro & Cardio",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Postgraduate rehabilitation specialization with intensive hospital residency.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 1,02,30,00,000",
        "totalFee": "₹ 20460.00 L",
        "eligibility": "BPT + Clinical Internship"
      },
      {
        "id": "pgimer-course-4",
        "name": "Ph.D. Allied Health",
        "subtitle": "Rehab Sciences",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral research in biomechanics, assistive robotics, and clinical recovery.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 32,08,50,000",
        "totalFee": "₹ 9625.50 L",
        "eligibility": "MPT / M.Sc Allied Health"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 39,
        "ctc": 32.6
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 36.4
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 30.9
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 25.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "BPT Physiotherapy · Batch 2025",
        "rating": 4.9,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at PGIMER combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Chandigarh."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "MPT Masters · Alumni 2024",
        "rating": 4.6,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Chandigarh. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.7,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "B.Sc Allied Tech · Batch 2024",
        "rating": 4.8,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.7,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.9,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is PGIMER - Postgraduate Institute of Medical Education recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, PGIMER - Postgraduate Institute of Medical Education (PGIMER) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 62,00,00,000 / year (flagship B.Sc Paramedical fee: ₹ 18,600 Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at PGIMER Chandigarh?",
        "a": "In recent placement drives, PGIMER achieved a 93% placement rate with an average package of ₹ 27.6 LPA and a highest package reaching ₹ 64.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 115-acre Chandigarh campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "PGIMER - Postgraduate Institute of Medical Education, established in 2001 in Chandigarh, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc Paramedical across a 115-acre smart campus with 313+ dedicated faculty and 4,700+ learners, the institution consistently achieves a 93% placement record with strong industry partnerships."
  },
  {
    "id": 51,
    "slug": "cmc",
    "stream": "Paramedical",
    "initials": "CMC",
    "accent": "#0f766e",
    "name": "CMC Vellore - Allied Health Sciences",
    "institutionType": "Private / Deemed University",
    "category": "Paramedical",
    "established": 2004,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "134 Acres",
    "totalStudents": "5,040+",
    "totalStudentsNum": 5040,
    "totalFaculty": "315+",
    "totalFacultyNum": 315,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 45,000 / year",
    "placementRate": 96,
    "avgCtcLpa": 10.6,
    "highestCtcLpa": 24.9,
    "roiMultiple": 7.9,
    "location": "Vellore, Tamil Nadu",
    "country": "India",
    "city": "Vellore",
    "district": "Vellore Urban",
    "state": "Tamil Nadu",
    "address": "Academic Block & Institutional Campus Road, Vellore, Tamil Nadu",
    "pinCode": "632014",
    "mapsUrl": "https://maps.google.com/?q=CMC%20Vellore%20-%20Allied%20Health%20Sciences%2C%20Vellore%2C%20Tamil%20Nadu",
    "website": "https://www.cmc.edu.in",
    "email": "admissions@cmc.edu.in",
    "phone": "+91 11 2659 1867",
    "altPhone": "+91 98110 21479",
    "rating": "9.1/10",
    "ratingScore": 9.1,
    "ratingOutOf5": 4.5,
    "reviewCount": 647,
    "program": "BPT / B.Sc MLT",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 1.35 L Total Fees",
    "feeLakhs": 1.35,
    "image": "./images/loc/chennai.webp",
    "gallery": [
      "./images/loc/chennai.webp",
      "./images/courses/pgdm.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/delhi.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "cmc-course-1",
        "name": "BPT Physiotherapy",
        "subtitle": "Sports & Rehab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Hands-on clinical rehabilitation degree covering orthopedics and neurology.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 25,556",
        "totalFee": "₹ 1.15 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "cmc-course-2",
        "name": "B.Sc Allied Tech",
        "subtitle": "Imaging & Lab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Diagnostic radiology, ICU technology, and pathology lab operations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 40,000",
        "totalFee": "₹ 1.20 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "cmc-course-3",
        "name": "MPT Masters",
        "subtitle": "Neuro & Cardio",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Postgraduate rehabilitation specialization with intensive hospital residency.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 74,500",
        "totalFee": "₹ 1.49 L",
        "eligibility": "BPT + Clinical Internship"
      },
      {
        "id": "cmc-course-4",
        "name": "Ph.D. Allied Health",
        "subtitle": "Rehab Sciences",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral research in biomechanics, assistive robotics, and clinical recovery.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 23,333",
        "totalFee": "₹ 70,000",
        "eligibility": "MPT / M.Sc Allied Health"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 40,
        "ctc": 12.5
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 14
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 11.9
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 10
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "BPT Physiotherapy · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at CMC combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Vellore."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "MPT Masters · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Vellore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "B.Sc Allied Tech · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is CMC Vellore - Allied Health Sciences recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, CMC Vellore - Allied Health Sciences (CMC) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 45,000 / year (flagship BPT / B.Sc MLT fee: ₹ 1.35 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at CMC Vellore?",
        "a": "In recent placement drives, CMC achieved a 96% placement rate with an average package of ₹ 10.6 LPA and a highest package reaching ₹ 24.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 134-acre Vellore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "CMC Vellore - Allied Health Sciences, established in 2004 in Vellore, Tamil Nadu, is a premier private / deemed university recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BPT / B.Sc MLT across a 134-acre smart campus with 315+ dedicated faculty and 5,040+ learners, the institution consistently achieves a 96% placement record with strong industry partnerships."
  },
  {
    "id": 52,
    "slug": "mchp",
    "stream": "Paramedical",
    "initials": "MCHP",
    "accent": "#b91c1c",
    "name": "Manipal College of Health Professions",
    "institutionType": "Private / Deemed University",
    "category": "Paramedical",
    "established": 2007,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "153 Acres",
    "totalStudents": "5,380+",
    "totalStudentsNum": 5380,
    "totalFaculty": "316+",
    "totalFacultyNum": 316,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 2,53,333 / year",
    "placementRate": 86,
    "avgCtcLpa": 11.6,
    "highestCtcLpa": 27.3,
    "roiMultiple": 1.5,
    "location": "Manipal, Karnataka",
    "country": "India",
    "city": "Manipal",
    "district": "Manipal Urban",
    "state": "Karnataka",
    "address": "Academic Block & Institutional Campus Road, Manipal, Karnataka",
    "pinCode": "576104",
    "mapsUrl": "https://maps.google.com/?q=Manipal%20College%20of%20Health%20Professions%2C%20Manipal%2C%20Karnataka",
    "website": "https://www.mchp.edu.in",
    "email": "admissions@mchp.edu.in",
    "phone": "+91 11 2659 1884",
    "altPhone": "+91 98110 21508",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 684,
    "program": "BPT Physiotherapy",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 7.60 L Total Fees",
    "feeLakhs": 7.6,
    "image": "./images/courses/pgdm.jpg",
    "gallery": [
      "./images/courses/pgdm.jpg",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "mchp-course-1",
        "name": "BPT Physiotherapy",
        "subtitle": "Sports & Rehab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Hands-on clinical rehabilitation degree covering orthopedics and neurology.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 1,43,556",
        "totalFee": "₹ 6.46 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "mchp-course-2",
        "name": "B.Sc Allied Tech",
        "subtitle": "Imaging & Lab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Diagnostic radiology, ICU technology, and pathology lab operations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 2,26,000",
        "totalFee": "₹ 6.78 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "mchp-course-3",
        "name": "MPT Masters",
        "subtitle": "Neuro & Cardio",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Postgraduate rehabilitation specialization with intensive hospital residency.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 4,18,000",
        "totalFee": "₹ 8.36 L",
        "eligibility": "BPT + Clinical Internship"
      },
      {
        "id": "mchp-course-4",
        "name": "Ph.D. Allied Health",
        "subtitle": "Rehab Sciences",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral research in biomechanics, assistive robotics, and clinical recovery.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 1,31,000",
        "totalFee": "₹ 3.93 L",
        "eligibility": "MPT / M.Sc Allied Health"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 41,
        "ctc": 13.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 15.3
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 13
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 10.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "BPT Physiotherapy · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at MCHP combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Manipal."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "MPT Masters · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Manipal. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "B.Sc Allied Tech · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Manipal College of Health Professions recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Manipal College of Health Professions (MCHP) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,53,333 / year (flagship BPT Physiotherapy fee: ₹ 7.60 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at MCHP Manipal?",
        "a": "In recent placement drives, MCHP achieved a 86% placement rate with an average package of ₹ 11.6 LPA and a highest package reaching ₹ 27.3 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 153-acre Manipal campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Manipal College of Health Professions, established in 2007 in Manipal, Karnataka, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BPT Physiotherapy across a 153-acre smart campus with 316+ dedicated faculty and 5,380+ learners, the institution consistently achieves a 86% placement record with strong industry partnerships."
  },
  {
    "id": 53,
    "slug": "sriher",
    "stream": "Paramedical",
    "initials": "SRIHER",
    "accent": "#1e40af",
    "name": "Sri Ramachandra Institute of Higher Education",
    "institutionType": "Private / Deemed University",
    "category": "Paramedical",
    "established": 2010,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "172 Acres",
    "totalStudents": "5,720+",
    "totalStudentsNum": 5720,
    "totalFaculty": "318+",
    "totalFacultyNum": 318,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 1,50,000 / year",
    "placementRate": 89,
    "avgCtcLpa": 12.6,
    "highestCtcLpa": 29.6,
    "roiMultiple": 2.8,
    "location": "Chennai, Tamil Nadu",
    "country": "India",
    "city": "Chennai",
    "district": "Chennai Urban",
    "state": "Tamil Nadu",
    "address": "Academic Block & Institutional Campus Road, Chennai, Tamil Nadu",
    "pinCode": "600036",
    "mapsUrl": "https://maps.google.com/?q=Sri%20Ramachandra%20Institute%20of%20Higher%20Education%2C%20Chennai%2C%20Tamil%20Nadu",
    "website": "https://www.sriher.edu.in",
    "email": "admissions@sriher.edu.in",
    "phone": "+91 11 2659 1901",
    "altPhone": "+91 98110 21537",
    "rating": "8.7/10",
    "ratingScore": 8.7,
    "ratingOutOf5": 4.3,
    "reviewCount": 721,
    "program": "B.Sc Allied Health",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 4.50 L Total Fees",
    "feeLakhs": 4.5,
    "image": "./images/loc/chennai.webp",
    "gallery": [
      "./images/loc/chennai.webp",
      "./images/courses/pgdm.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "sriher-course-1",
        "name": "BPT Physiotherapy",
        "subtitle": "Sports & Rehab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Hands-on clinical rehabilitation degree covering orthopedics and neurology.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 84,889",
        "totalFee": "₹ 3.82 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "sriher-course-2",
        "name": "B.Sc Allied Tech",
        "subtitle": "Imaging & Lab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Diagnostic radiology, ICU technology, and pathology lab operations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 1,34,000",
        "totalFee": "₹ 4.02 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "sriher-course-3",
        "name": "MPT Masters",
        "subtitle": "Neuro & Cardio",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Postgraduate rehabilitation specialization with intensive hospital residency.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 2,47,500",
        "totalFee": "₹ 4.95 L",
        "eligibility": "BPT + Clinical Internship"
      },
      {
        "id": "sriher-course-4",
        "name": "Ph.D. Allied Health",
        "subtitle": "Rehab Sciences",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral research in biomechanics, assistive robotics, and clinical recovery.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 77,667",
        "totalFee": "₹ 2.33 L",
        "eligibility": "MPT / M.Sc Allied Health"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 42,
        "ctc": 14.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 16.6
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 14.1
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 11.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "BPT Physiotherapy · Batch 2025",
        "rating": 4.5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at SRIHER combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Chennai."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "MPT Masters · Alumni 2024",
        "rating": 4.2,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Chennai. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.3,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "B.Sc Allied Tech · Batch 2024",
        "rating": 4.4,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.3,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Sri Ramachandra Institute of Higher Education recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Sri Ramachandra Institute of Higher Education (SRIHER) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 1,50,000 / year (flagship B.Sc Allied Health fee: ₹ 4.50 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at SRIHER Chennai?",
        "a": "In recent placement drives, SRIHER achieved a 89% placement rate with an average package of ₹ 12.6 LPA and a highest package reaching ₹ 29.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 172-acre Chennai campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Sri Ramachandra Institute of Higher Education, established in 2010 in Chennai, Tamil Nadu, is a premier private / deemed university recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in B.Sc Allied Health across a 172-acre smart campus with 318+ dedicated faculty and 5,720+ learners, the institution consistently achieves a 89% placement record with strong industry partnerships."
  },
  {
    "id": 54,
    "slug": "jamia",
    "stream": "Paramedical",
    "initials": "JAMIA",
    "accent": "#111111",
    "name": "Jamia Hamdard - School of Nursing & Allied Health",
    "institutionType": "Private / Deemed University",
    "category": "Paramedical",
    "established": 2013,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "191 Acres",
    "totalStudents": "6,060+",
    "totalStudentsNum": 6060,
    "totalFaculty": "466+",
    "totalFacultyNum": 466,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 1,60,000 / year",
    "placementRate": 92,
    "avgCtcLpa": 13.6,
    "highestCtcLpa": 32,
    "roiMultiple": 2.8,
    "location": "New Delhi, Delhi NCR",
    "country": "India",
    "city": "New Delhi",
    "district": "New Delhi Urban",
    "state": "Delhi NCR",
    "address": "Academic Block & Institutional Campus Road, New Delhi, Delhi NCR",
    "pinCode": "110016",
    "mapsUrl": "https://maps.google.com/?q=Jamia%20Hamdard%20-%20School%20of%20Nursing%20%26%20Allied%20Health%2C%20New%20Delhi%2C%20Delhi%20NCR",
    "website": "https://www.jamia.edu.in",
    "email": "admissions@jamia.edu.in",
    "phone": "+91 11 2659 1918",
    "altPhone": "+91 98110 21566",
    "rating": "8.8/10",
    "ratingScore": 8.8,
    "ratingOutOf5": 4.4,
    "reviewCount": 758,
    "program": "BPT / B.Optom",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 4.80 L Total Fees",
    "feeLakhs": 4.8,
    "image": "./images/loc/delhi.webp",
    "gallery": [
      "./images/loc/delhi.webp",
      "./images/courses/pgdm.jpg",
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "jamia-course-1",
        "name": "BPT Physiotherapy",
        "subtitle": "Sports & Rehab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "4.5 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Hands-on clinical rehabilitation degree covering orthopedics and neurology.",
        "image": "./images/loc/banglore.webp",
        "annualFee": "₹ 90,667",
        "totalFee": "₹ 4.08 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "jamia-course-2",
        "name": "B.Sc Allied Tech",
        "subtitle": "Imaging & Lab",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Diagnostic radiology, ICU technology, and pathology lab operations.",
        "image": "./images/loc/delhi.webp",
        "annualFee": "₹ 1,42,667",
        "totalFee": "₹ 4.28 L",
        "eligibility": "10+2 PCB 50%"
      },
      {
        "id": "jamia-course-3",
        "name": "MPT Masters",
        "subtitle": "Neuro & Cardio",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Postgraduate rehabilitation specialization with intensive hospital residency.",
        "image": "./images/courses/pgdm.jpg",
        "annualFee": "₹ 2,64,000",
        "totalFee": "₹ 5.28 L",
        "eligibility": "BPT + Clinical Internship"
      },
      {
        "id": "jamia-course-4",
        "name": "Ph.D. Allied Health",
        "subtitle": "Rehab Sciences",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "3–4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral research in biomechanics, assistive robotics, and clinical recovery.",
        "image": "./images/loc/chennai.webp",
        "annualFee": "₹ 82,667",
        "totalFee": "₹ 2.48 L",
        "eligibility": "MPT / M.Sc Allied Health"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 43,
        "ctc": 16
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 18
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 15.2
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 12.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "BPT Physiotherapy · Batch 2025",
        "rating": 4.6,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at JAMIA combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in New Delhi."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "MPT Masters · Alumni 2024",
        "rating": 4.3,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across New Delhi. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.4,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "B.Sc Allied Tech · Batch 2024",
        "rating": 4.5,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.4,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.6,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Jamia Hamdard - School of Nursing & Allied Health recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Jamia Hamdard - School of Nursing & Allied Health (JAMIA) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 1,60,000 / year (flagship BPT / B.Optom fee: ₹ 4.80 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at JAMIA New Delhi?",
        "a": "In recent placement drives, JAMIA achieved a 92% placement rate with an average package of ₹ 13.6 LPA and a highest package reaching ₹ 32 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 191-acre New Delhi campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Jamia Hamdard - School of Nursing & Allied Health, established in 2013 in New Delhi, Delhi NCR, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BPT / B.Optom across a 191-acre smart campus with 466+ dedicated faculty and 6,060+ learners, the institution consistently achieves a 92% placement record with strong industry partnerships."
  },
  {
    "id": 55,
    "slug": "christ",
    "stream": "Computer Applications",
    "initials": "CHRIST",
    "accent": "#1e40af",
    "name": "Christ University",
    "institutionType": "Private / Deemed University",
    "category": "Computer Applications",
    "established": 2016,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "210 Acres",
    "totalStudents": "6,400+",
    "totalStudentsNum": 6400,
    "totalFaculty": "457+",
    "totalFacultyNum": 457,
    "studentFacultyRatio": "14:1",
    "averageAnnualFee": "₹ 1,55,000 / year",
    "placementRate": 95,
    "avgCtcLpa": 12.7,
    "highestCtcLpa": 29.8,
    "roiMultiple": 2.7,
    "location": "Bangalore, Karnataka",
    "country": "India",
    "city": "Bangalore",
    "district": "Bangalore Urban",
    "state": "Karnataka",
    "address": "Academic Block & Institutional Campus Road, Bangalore, Karnataka",
    "pinCode": "560076",
    "mapsUrl": "https://maps.google.com/?q=Christ%20University%2C%20Bangalore%2C%20Karnataka",
    "website": "https://www.christ.edu.in",
    "email": "admissions@christ.edu.in",
    "phone": "+91 11 2659 1935",
    "altPhone": "+91 98110 21595",
    "rating": "9.0/10",
    "ratingScore": 9,
    "ratingOutOf5": 4.5,
    "reviewCount": 795,
    "program": "BCA / MCA",
    "degreeLevel": "UG & PG",
    "fee": "₹ 4.65 L Total Fees",
    "feeLakhs": 4.65,
    "image": "./images/loc/banglore.webp",
    "gallery": [
      "./images/loc/banglore.webp",
      "./images/courses/mca.jpg",
      "./images/courses/btech.jpg",
      "./images/courses/datascience.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "christ-course-1",
        "name": "BCA Systems",
        "subtitle": "Cloud & DevOps",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Practical software degree covering full-stack development, databases, and cloud.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 1,31,667",
        "totalFee": "₹ 3.95 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "christ-course-2",
        "name": "Online BCA",
        "subtitle": "Data & Web Tech",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "Live coding labs, GitHub portfolio capstone, and flexible semester pace.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,38,333",
        "totalFee": "₹ 4.15 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "christ-course-3",
        "name": "Online MCA",
        "subtitle": "AI & Full-Stack",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "AICTE-aligned postgraduate track mastering distributed backend and applied AI.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 2,56,000",
        "totalFee": "₹ 5.12 L",
        "eligibility": "Graduation with Math / CS"
      },
      {
        "id": "christ-course-4",
        "name": "Ph.D. Computing",
        "subtitle": "Doctoral AI Track",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral computing research across cybersecurity, NLP, and high-scale algorithms.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 60,250",
        "totalFee": "₹ 2.41 L",
        "eligibility": "MCA / M.Tech + NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 44,
        "ctc": 15
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 16.8
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 14.2
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 11.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "BCA Systems · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at CHRIST combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Bangalore."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Online MCA · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Bangalore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Online BCA · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Christ University recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Christ University (CHRIST) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 1,55,000 / year (flagship BCA / MCA fee: ₹ 4.65 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at CHRIST Bangalore?",
        "a": "In recent placement drives, CHRIST achieved a 95% placement rate with an average package of ₹ 12.7 LPA and a highest package reaching ₹ 29.8 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 210-acre Bangalore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Christ University, established in 2016 in Bangalore, Karnataka, is a premier private / deemed university recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BCA / MCA across a 210-acre smart campus with 457+ dedicated faculty and 6,400+ learners, the institution consistently achieves a 95% placement record with strong industry partnerships."
  },
  {
    "id": 56,
    "slug": "sicsr",
    "stream": "Computer Applications",
    "initials": "SICSR",
    "accent": "#b91c1c",
    "name": "Symbiosis Institute of Computer Studies [SICSR]",
    "institutionType": "Private / Deemed University",
    "category": "Computer Applications",
    "established": 1995,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "229 Acres",
    "totalStudents": "6,740+",
    "totalStudentsNum": 6740,
    "totalFaculty": "449+",
    "totalFacultyNum": 449,
    "studentFacultyRatio": "15:1",
    "averageAnnualFee": "₹ 2,10,000 / year",
    "placementRate": 98,
    "avgCtcLpa": 10.6,
    "highestCtcLpa": 24.9,
    "roiMultiple": 1.7,
    "location": "Pune, Maharashtra",
    "country": "India",
    "city": "Pune",
    "district": "Pune Urban",
    "state": "Maharashtra",
    "address": "Academic Block & Institutional Campus Road, Pune, Maharashtra",
    "pinCode": "411004",
    "mapsUrl": "https://maps.google.com/?q=Symbiosis%20Institute%20of%20Computer%20Studies%20%5BSICSR%5D%2C%20Pune%2C%20Maharashtra",
    "website": "https://www.sicsr.edu.in",
    "email": "admissions@sicsr.edu.in",
    "phone": "+91 11 2659 1952",
    "altPhone": "+91 98110 21624",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 832,
    "program": "BCA",
    "degreeLevel": "Undergraduate",
    "fee": "₹ 6.30 L Total Fees",
    "feeLakhs": 6.3,
    "image": "./images/loc/pune.webp",
    "gallery": [
      "./images/loc/pune.webp",
      "./images/courses/mca.jpg",
      "./images/courses/datascience.jpg",
      "./images/loc/banglore.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "sicsr-course-1",
        "name": "BCA Systems",
        "subtitle": "Cloud & DevOps",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Practical software degree covering full-stack development, databases, and cloud.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 1,78,333",
        "totalFee": "₹ 5.35 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "sicsr-course-2",
        "name": "Online BCA",
        "subtitle": "Data & Web Tech",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Live coding labs, GitHub portfolio capstone, and flexible semester pace.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 1,87,333",
        "totalFee": "₹ 5.62 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "sicsr-course-3",
        "name": "Online MCA",
        "subtitle": "AI & Full-Stack",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "AICTE-aligned postgraduate track mastering distributed backend and applied AI.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 3,46,500",
        "totalFee": "₹ 6.93 L",
        "eligibility": "Graduation with Math / CS"
      },
      {
        "id": "sicsr-course-4",
        "name": "Ph.D. Computing",
        "subtitle": "Doctoral AI Track",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral computing research across cybersecurity, NLP, and high-scale algorithms.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 81,500",
        "totalFee": "₹ 3.26 L",
        "eligibility": "MCA / M.Tech + NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 38,
        "ctc": 12.5
      },
      {
        "label": "Consulting & Strategy",
        "pct": 25,
        "ctc": 14
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 11.9
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 10
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "BCA Systems · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at SICSR combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Pune."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Online MCA · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Pune. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Online BCA · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Symbiosis Institute of Computer Studies [SICSR] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Symbiosis Institute of Computer Studies [SICSR] (SICSR) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 2,10,000 / year (flagship BCA fee: ₹ 6.30 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at SICSR Pune?",
        "a": "In recent placement drives, SICSR achieved a 98% placement rate with an average package of ₹ 10.6 LPA and a highest package reaching ₹ 24.9 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 229-acre Pune campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Symbiosis Institute of Computer Studies [SICSR], established in 1995 in Pune, Maharashtra, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BCA across a 229-acre smart campus with 449+ dedicated faculty and 6,740+ learners, the institution consistently achieves a 98% placement record with strong industry partnerships."
  },
  {
    "id": 57,
    "slug": "nitt",
    "stream": "Computer Applications",
    "initials": "NIT-T",
    "accent": "#1e3a8a",
    "name": "NIT Trichy - National Institute of Technology",
    "institutionType": "Private / Deemed University",
    "category": "Computer Applications",
    "established": 1998,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "248 Acres",
    "totalStudents": "7,080+",
    "totalStudentsNum": 7080,
    "totalFaculty": "443+",
    "totalFacultyNum": 443,
    "studentFacultyRatio": "16:1",
    "averageAnnualFee": "₹ 95,000 / year",
    "placementRate": 88,
    "avgCtcLpa": 11.6,
    "highestCtcLpa": 27.3,
    "roiMultiple": 4.1,
    "location": "Tiruchirappalli, Tamil Nadu",
    "country": "India",
    "city": "Tiruchirappalli",
    "district": "Tiruchirappalli Urban",
    "state": "Tamil Nadu",
    "address": "Academic Block & Institutional Campus Road, Tiruchirappalli, Tamil Nadu",
    "pinCode": "180167",
    "mapsUrl": "https://maps.google.com/?q=NIT%20Trichy%20-%20National%20Institute%20of%20Technology%2C%20Tiruchirappalli%2C%20Tamil%20Nadu",
    "website": "https://www.nitt.edu.in",
    "email": "admissions@nitt.edu.in",
    "phone": "+91 11 2659 1969",
    "altPhone": "+91 98110 21653",
    "rating": "9.4/10",
    "ratingScore": 9.4,
    "ratingOutOf5": 4.7,
    "reviewCount": 869,
    "program": "MCA",
    "degreeLevel": "Postgraduate",
    "fee": "₹ 2.85 L Total Fees",
    "feeLakhs": 2.85,
    "image": "./images/courses/mca.jpg",
    "gallery": [
      "./images/courses/mca.jpg",
      "./images/loc/banglore.webp",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "nitt-course-1",
        "name": "BCA Systems",
        "subtitle": "Cloud & DevOps",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Practical software degree covering full-stack development, databases, and cloud.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 80,667",
        "totalFee": "₹ 2.42 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "nitt-course-2",
        "name": "Online BCA",
        "subtitle": "Data & Web Tech",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "Live coding labs, GitHub portfolio capstone, and flexible semester pace.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 84,667",
        "totalFee": "₹ 2.54 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "nitt-course-3",
        "name": "Online MCA",
        "subtitle": "AI & Full-Stack",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "AICTE-aligned postgraduate track mastering distributed backend and applied AI.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 1,57,000",
        "totalFee": "₹ 3.14 L",
        "eligibility": "Graduation with Math / CS"
      },
      {
        "id": "nitt-course-4",
        "name": "Ph.D. Computing",
        "subtitle": "Doctoral AI Track",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral computing research across cybersecurity, NLP, and high-scale algorithms.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 36,750",
        "totalFee": "₹ 1.47 L",
        "eligibility": "MCA / M.Tech + NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 39,
        "ctc": 13.7
      },
      {
        "label": "Consulting & Strategy",
        "pct": 26,
        "ctc": 15.3
      },
      {
        "label": "Product & Analytics",
        "pct": 21,
        "ctc": 13
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 10.9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "BCA Systems · Batch 2025",
        "rating": 4.9,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at NIT-T combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Tiruchirappalli."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Online MCA · Alumni 2024",
        "rating": 4.6,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Tiruchirappalli. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.7,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Online BCA · Batch 2024",
        "rating": 4.8,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.7,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.9,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is NIT Trichy - National Institute of Technology recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, NIT Trichy - National Institute of Technology (NIT-T) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 95,000 / year (flagship MCA fee: ₹ 2.85 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at NIT-T Tiruchirappalli?",
        "a": "In recent placement drives, NIT-T achieved a 88% placement rate with an average package of ₹ 11.6 LPA and a highest package reaching ₹ 27.3 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 248-acre Tiruchirappalli campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "NIT Trichy - National Institute of Technology, established in 1998 in Tiruchirappalli, Tamil Nadu, is a premier private / deemed university recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in MCA across a 248-acre smart campus with 443+ dedicated faculty and 7,080+ learners, the institution consistently achieves a 88% placement record with strong industry partnerships."
  },
  {
    "id": 58,
    "slug": "vit",
    "stream": "Computer Applications",
    "initials": "VIT",
    "accent": "#1d4ed8",
    "name": "VIT Vellore - School of Computer Science",
    "institutionType": "Private / Deemed University",
    "category": "Computer Applications",
    "established": 2001,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "267 Acres",
    "totalStudents": "7,420+",
    "totalStudentsNum": 7420,
    "totalFaculty": "436+",
    "totalFacultyNum": 436,
    "studentFacultyRatio": "17:1",
    "averageAnnualFee": "₹ 1,10,000 / year",
    "placementRate": 91,
    "avgCtcLpa": 12.6,
    "highestCtcLpa": 29.6,
    "roiMultiple": 3.8,
    "location": "Vellore, Tamil Nadu",
    "country": "India",
    "city": "Vellore",
    "district": "Vellore Urban",
    "state": "Tamil Nadu",
    "address": "Academic Block & Institutional Campus Road, Vellore, Tamil Nadu",
    "pinCode": "632014",
    "mapsUrl": "https://maps.google.com/?q=VIT%20Vellore%20-%20School%20of%20Computer%20Science%2C%20Vellore%2C%20Tamil%20Nadu",
    "website": "https://www.vit.edu.in",
    "email": "admissions@vit.edu.in",
    "phone": "+91 11 2659 1986",
    "altPhone": "+91 98110 21682",
    "rating": "8.9/10",
    "ratingScore": 8.9,
    "ratingOutOf5": 4.5,
    "reviewCount": 906,
    "program": "BCA / MCA",
    "degreeLevel": "UG & PG",
    "fee": "₹ 3.30 L Total Fees",
    "feeLakhs": 3.3,
    "image": "./images/loc/chennai.webp",
    "gallery": [
      "./images/loc/chennai.webp",
      "./images/courses/mca.jpg",
      "./images/loc/delhi.webp",
      "./images/loc/pune.webp"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "vit-course-1",
        "name": "BCA Systems",
        "subtitle": "Cloud & DevOps",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Practical software degree covering full-stack development, databases, and cloud.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 93,333",
        "totalFee": "₹ 2.80 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "vit-course-2",
        "name": "Online BCA",
        "subtitle": "Data & Web Tech",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Live coding labs, GitHub portfolio capstone, and flexible semester pace.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 98,333",
        "totalFee": "₹ 2.95 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "vit-course-3",
        "name": "Online MCA",
        "subtitle": "AI & Full-Stack",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "AICTE-aligned postgraduate track mastering distributed backend and applied AI.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 1,81,500",
        "totalFee": "₹ 3.63 L",
        "eligibility": "Graduation with Math / CS"
      },
      {
        "id": "vit-course-4",
        "name": "Ph.D. Computing",
        "subtitle": "Doctoral AI Track",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral computing research across cybersecurity, NLP, and high-scale algorithms.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 42,750",
        "totalFee": "₹ 1.71 L",
        "eligibility": "MCA / M.Tech + NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 40,
        "ctc": 14.9
      },
      {
        "label": "Consulting & Strategy",
        "pct": 27,
        "ctc": 16.6
      },
      {
        "label": "Product & Analytics",
        "pct": 20,
        "ctc": 14.1
      },
      {
        "label": "Finance & Ops",
        "pct": 15,
        "ctc": 11.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "BCA Systems · Batch 2025",
        "rating": 4.7,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at VIT combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Vellore."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Online MCA · Alumni 2024",
        "rating": 4.4,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Vellore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.5,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "Online BCA · Batch 2024",
        "rating": 4.6,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.5,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.7,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is VIT Vellore - School of Computer Science recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, VIT Vellore - School of Computer Science (VIT) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 1,10,000 / year (flagship BCA / MCA fee: ₹ 3.30 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at VIT Vellore?",
        "a": "In recent placement drives, VIT achieved a 91% placement rate with an average package of ₹ 12.6 LPA and a highest package reaching ₹ 29.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 267-acre Vellore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "VIT Vellore - School of Computer Science, established in 2001 in Vellore, Tamil Nadu, is a premier private / deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in BCA / MCA across a 267-acre smart campus with 436+ dedicated faculty and 7,420+ learners, the institution consistently achieves a 91% placement record with strong industry partnerships."
  },
  {
    "id": 59,
    "slug": "cu",
    "stream": "Computer Applications",
    "initials": "CU",
    "accent": "#9f1c33",
    "name": "Chandigarh University [CU Online]",
    "institutionType": "UGC-Entitled Deemed University",
    "category": "Computer Applications",
    "established": 2004,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A+",
    "campusArea": "286 Acres",
    "totalStudents": "7,760+",
    "totalStudentsNum": 7760,
    "totalFaculty": "431+",
    "totalFacultyNum": 431,
    "studentFacultyRatio": "18:1",
    "averageAnnualFee": "₹ 46,667 / year",
    "placementRate": 94,
    "avgCtcLpa": 13.6,
    "highestCtcLpa": 32,
    "roiMultiple": 9.7,
    "location": "Mohali, Punjab",
    "country": "India",
    "city": "Mohali",
    "district": "Mohali Urban",
    "state": "Punjab",
    "address": "Academic Block & Institutional Campus Road, Mohali, Punjab",
    "pinCode": "140413",
    "mapsUrl": "https://maps.google.com/?q=Chandigarh%20University%20%5BCU%20Online%5D%2C%20Mohali%2C%20Punjab",
    "website": "https://www.cu.edu.in",
    "email": "admissions@cu.edu.in",
    "phone": "+91 11 2659 2003",
    "altPhone": "+91 98110 21711",
    "rating": "8.8/10",
    "ratingScore": 8.8,
    "ratingOutOf5": 4.4,
    "reviewCount": 943,
    "program": "Online MCA",
    "degreeLevel": "Postgraduate",
    "fee": "₹ 1.40 L Total Fees",
    "feeLakhs": 1.4,
    "image": "./images/loc/chandigarh.webp",
    "gallery": [
      "./images/loc/chandigarh.webp",
      "./images/courses/mca.jpg",
      "./images/loc/pune.webp",
      "./images/courses/mba.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "cu-course-1",
        "name": "BCA Systems",
        "subtitle": "Cloud & DevOps",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Practical software degree covering full-stack development, databases, and cloud.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 39,667",
        "totalFee": "₹ 1.19 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "cu-course-2",
        "name": "Online BCA",
        "subtitle": "Data & Web Tech",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "Live coding labs, GitHub portfolio capstone, and flexible semester pace.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 41,667",
        "totalFee": "₹ 1.25 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "cu-course-3",
        "name": "Online MCA",
        "subtitle": "AI & Full-Stack",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A+",
        "desc": "AICTE-aligned postgraduate track mastering distributed backend and applied AI.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 77,000",
        "totalFee": "₹ 1.54 L",
        "eligibility": "Graduation with Math / CS"
      },
      {
        "id": "cu-course-4",
        "name": "Ph.D. Computing",
        "subtitle": "Doctoral AI Track",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A+",
        "desc": "Doctoral computing research across cybersecurity, NLP, and high-scale algorithms.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 18,000",
        "totalFee": "₹ 72,000",
        "eligibility": "MCA / M.Tech + NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 41,
        "ctc": 16
      },
      {
        "label": "Consulting & Strategy",
        "pct": 28,
        "ctc": 18
      },
      {
        "label": "Product & Analytics",
        "pct": 19,
        "ctc": 15.2
      },
      {
        "label": "Finance & Ops",
        "pct": 14,
        "ctc": 12.8
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Ananya Verma",
        "initials": "AV",
        "batch": "BCA Systems · Batch 2025",
        "rating": 4.6,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at CU combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Mohali."
      },
      {
        "author": "Kabir Sharma",
        "initials": "KS",
        "batch": "Online MCA · Alumni 2024",
        "rating": 4.3,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Mohali. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.4,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "Online BCA · Batch 2024",
        "rating": 4.5,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.4,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.6,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is Chandigarh University [CU Online] recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, Chandigarh University [CU Online] (CU) holds NAAC A+ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 46,667 / year (flagship Online MCA fee: ₹ 1.40 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at CU Mohali?",
        "a": "In recent placement drives, CU achieved a 94% placement rate with an average package of ₹ 13.6 LPA and a highest package reaching ₹ 32 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 286-acre Mohali campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "Chandigarh University [CU Online], established in 2004 in Mohali, Punjab, is a premier ugc-entitled deemed university recognized with NAAC A+ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in Online MCA across a 286-acre smart campus with 431+ dedicated faculty and 7,760+ learners, the institution consistently achieves a 94% placement record with strong industry partnerships."
  },
  {
    "id": 60,
    "slug": "jain",
    "stream": "Computer Applications",
    "initials": "JAIN",
    "accent": "#111111",
    "name": "JAIN (Deemed-to-be University) Online",
    "institutionType": "UGC-Entitled Deemed University",
    "category": "Computer Applications",
    "established": 2007,
    "affiliation": "UGC-DEB & Autonomous",
    "accreditation": "NAAC A++",
    "campusArea": "305 Acres",
    "totalStudents": "8,100+",
    "totalStudentsNum": 8100,
    "totalFaculty": "623+",
    "totalFacultyNum": 623,
    "studentFacultyRatio": "13:1",
    "averageAnnualFee": "₹ 53,333 / year",
    "placementRate": 97,
    "avgCtcLpa": 9.6,
    "highestCtcLpa": 22.6,
    "roiMultiple": 6,
    "location": "Bangalore, Karnataka",
    "country": "India",
    "city": "Bangalore",
    "district": "Bangalore Urban",
    "state": "Karnataka",
    "address": "Academic Block & Institutional Campus Road, Bangalore, Karnataka",
    "pinCode": "560076",
    "mapsUrl": "https://maps.google.com/?q=JAIN%20(Deemed-to-be%20University)%20Online%2C%20Bangalore%2C%20Karnataka",
    "website": "https://www.jain.edu.in",
    "email": "admissions@jain.edu.in",
    "phone": "+91 11 2659 2020",
    "altPhone": "+91 98110 21740",
    "rating": "8.7/10",
    "ratingScore": 8.7,
    "ratingOutOf5": 4.3,
    "reviewCount": 980,
    "program": "Online BCA / MCA",
    "degreeLevel": "UG & PG",
    "fee": "₹ 1.60 L Total Fees",
    "feeLakhs": 1.6,
    "image": "./images/loc/banglore.webp",
    "gallery": [
      "./images/loc/banglore.webp",
      "./images/courses/mca.jpg",
      "./images/courses/mba.jpg",
      "./images/courses/btech.jpg"
    ],
    "facilities": [
      "Hostel",
      "Library",
      "Wi-Fi Campus",
      "Sports Complex",
      "Computer Labs",
      "Cafeteria",
      "Auditorium",
      "Medical Center",
      "Transport",
      "Placement Cell"
    ],
    "coursesOffered": [
      {
        "id": "jain-course-1",
        "name": "BCA Systems",
        "subtitle": "Cloud & DevOps",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Practical software degree covering full-stack development, databases, and cloud.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 45,333",
        "totalFee": "₹ 1.36 L",
        "eligibility": "10+2 50% Aggregate"
      },
      {
        "id": "jain-course-2",
        "name": "Online BCA",
        "subtitle": "Data & Web Tech",
        "levelCategory": "ug",
        "level": "UG",
        "duration": "3 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "Live coding labs, GitHub portfolio capstone, and flexible semester pace.",
        "image": "./images/courses/datascience.jpg",
        "annualFee": "₹ 47,667",
        "totalFee": "₹ 1.43 L",
        "eligibility": "10+2 Pass (Any Stream)"
      },
      {
        "id": "jain-course-3",
        "name": "Online MCA",
        "subtitle": "AI & Full-Stack",
        "levelCategory": "pg",
        "level": "PG",
        "duration": "2 Years",
        "mode": "Online",
        "accreditation": "NAAC A++",
        "desc": "AICTE-aligned postgraduate track mastering distributed backend and applied AI.",
        "image": "./images/courses/mca.jpg",
        "annualFee": "₹ 88,000",
        "totalFee": "₹ 1.76 L",
        "eligibility": "Graduation with Math / CS"
      },
      {
        "id": "jain-course-4",
        "name": "Ph.D. Computing",
        "subtitle": "Doctoral AI Track",
        "levelCategory": "doc",
        "level": "Doctoral",
        "duration": "4 Years",
        "mode": "Campus",
        "accreditation": "NAAC A++",
        "desc": "Doctoral computing research across cybersecurity, NLP, and high-scale algorithms.",
        "image": "./images/courses/btech.jpg",
        "annualFee": "₹ 20,750",
        "totalFee": "₹ 83,000",
        "eligibility": "MCA / M.Tech + NET / GATE"
      }
    ],
    "placementBreakdown": [
      {
        "label": "Core & Domain",
        "pct": 42,
        "ctc": 11.3
      },
      {
        "label": "Consulting & Strategy",
        "pct": 24,
        "ctc": 12.7
      },
      {
        "label": "Product & Analytics",
        "pct": 22,
        "ctc": 10.8
      },
      {
        "label": "Finance & Ops",
        "pct": 16,
        "ctc": 9
      }
    ],
    "feeBreakdown": {
      "tuitionPct": 68,
      "hostelPct": 22,
      "labsCampusPct": 10,
      "scholarshipMaxPct": 30
    },
    "studentReviews": [
      {
        "author": "Siddharth Nair",
        "initials": "SN",
        "batch": "BCA Systems · Batch 2025",
        "rating": 4.5,
        "headline": "Strong faculty depth and structured placement preparation",
        "quote": "Faculty mentors at JAIN combine rigorous coursework with live industry projects. The dedicated placement cell ensured multiple pre-placement offers in Bangalore."
      },
      {
        "author": "Divya Menon",
        "initials": "DM",
        "batch": "Online MCA · Alumni 2024",
        "rating": 4.2,
        "headline": "Transparent fee structure and strong peer community",
        "quote": "Zero hidden semester costs, responsive library & computer labs, and a collaborative cohort across Bangalore. Return on investment has been genuinely rewarding."
      },
      {
        "author": "Sneha Iyer",
        "initials": "SI",
        "batch": "Campus & Hostel Review · 2025",
        "rating": 4.3,
        "headline": "Well-maintained campus infrastructure and student support",
        "quote": "High-speed Wi-Fi across hostels, well-equipped auditorium events, and active technical/management clubs make day-to-day campus life seamless."
      },
      {
        "author": "Priya Kulkarni",
        "initials": "PK",
        "batch": "Online BCA · Batch 2024",
        "rating": 4.4,
        "headline": "Practical curriculum aligned with corporate recruiters",
        "quote": "Regular capstone sprints, mock interviews, and alumni mentorship bridged the gap between classroom theory and final hiring interviews."
      },
      {
        "author": "Aarav Mehta",
        "initials": "AM",
        "batch": "Scholarship & Aid · 2025",
        "rating": 4.3,
        "headline": "Accessible merit scholarships and supportive advisors",
        "quote": "Applying for semester merit waivers was transparent and straightforward. Administrative teams guided documentation cleanly from enrollment onwards."
      },
      {
        "author": "Rohan Deshmukh",
        "initials": "RD",
        "batch": "Research & Labs · Doctoral Scholar",
        "rating": 4.5,
        "headline": "Modern labs, journal access, and funded fellowship support",
        "quote": "Access to IEEE/Scopus journals, cross-disciplinary workshops, and responsive faculty supervision accelerated publication and patent filing."
      }
    ],
    "faqs": [
      {
        "q": "Is JAIN (Deemed-to-be University) Online recognized by UGC-DEB & Autonomous and NAAC?",
        "a": "Yes, JAIN (Deemed-to-be University) Online (JAIN) holds NAAC A++ accreditation and recognized UGC-DEB & Autonomous approvals, ensuring its degrees are valid for corporate employment and higher studies in India and abroad."
      },
      {
        "q": "What are the eligibility criteria and selection rounds for UG, PG, and Doctoral programs?",
        "a": "UG tracks typically require 10+2 with entrance qualification (CUET / JEE / NEET / institute test), PG tracks accept Graduation + national scores like CAT / GATE / CUET-PG, and Doctoral fellowships assess Master's research proposals with NET/GATE & interviews."
      },
      {
        "q": "What is the average annual fee and are scholarships or EMI options available?",
        "a": "The average annual fee starts around ₹ 53,333 / year (flagship Online BCA / MCA fee: ₹ 1.60 L Total Fees). Merit-cum-means scholarships covering up to 30% of tuition and zero-cost semester EMI assistance are available for eligible students."
      },
      {
        "q": "How are campus placements and average CTC packages at JAIN Bangalore?",
        "a": "In recent placement drives, JAIN achieved a 97% placement rate with an average package of ₹ 9.6 LPA and a highest package reaching ₹ 22.6 LPA across Core, Consulting, Analytics, and Finance roles."
      },
      {
        "q": "Does the 305-acre Bangalore campus offer hostel and medical facilities?",
        "a": "Yes, students have access to all 10 core amenities including Residential Hostels, Digital Library, 24x7 Wi-Fi Campus, Sports Complex, Computer Labs, Cafeteria, Auditorium, Medical Center, Transport, and Placement Cell."
      }
    ],
    "about": "JAIN (Deemed-to-be University) Online, established in 2007 in Bangalore, Karnataka, is a premier ugc-entitled deemed university recognized with NAAC A++ accreditation and UGC-DEB & Autonomous approvals. Offering flagship UG, PG, and Doctoral programs in Online BCA / MCA across a 305-acre smart campus with 623+ dedicated faculty and 8,100+ learners, the institution consistently achieves a 97% placement record with strong industry partnerships."
  }
];

  function renderUniversityCard(col, coursesHref) {
    const detailHref = col.id ? `./university.php?id=${col.id}` : (coursesHref || './universities.php');
    const targetHref = coursesHref || detailHref;
    const cityImages = {
      ahmedabad: 'ahemdabad.webp', 'new delhi': 'delhi.webp', 'delhi ncr': 'delhi.webp', delhi: 'delhi.webp',
      mumbai: 'mumbai.webp', bangalore: 'banglore.webp', bengaluru: 'banglore.webp', kozhikode: 'banglore.webp',
      chennai: 'chennai.webp', kolkata: 'kolcutta.webp', pune: 'pune.webp', dehradun: 'dehradoon.webp',
      hyderabad: 'hyderabad.webp', jaipur: 'jaipur.webp', lucknow: 'luckhnow.webp', chandigarh: 'chandigarh.webp'
    };
    const city = (col.location || '').split(',')[0].trim().toLowerCase();
    const campusImage = `./images/loc/${cityImages[city] || 'delhi.webp'}`;
    return `
      <article class="ub-college-card">
        <div class="ub-college-image">
          <img src="${campusImage}" alt="${col.name} and its city" loading="lazy" />
          <span class="ub-college-save" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.7L6 21V4.75Z" /></svg>
          </span>
        </div>
        <div class="ub-college-top">
          <div class="ub-college-head-row">
            <div class="ub-college-crest" aria-hidden="true">
              <span class="ub-crest-ring">${col.initials}</span>
            </div>
          </div>
          <div class="ub-college-meta">
            <h3 class="ub-college-name">${col.name}</h3>
            <div class="ub-college-subline">
              <span class="ub-college-loc">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>${col.location}</span>
              </span>
            </div>
          </div>
        </div>
        <div class="ub-college-bottom">
          <div class="ub-college-stat">
            <strong><span class="ub-star-icon" aria-hidden="true">&#9733;</span> ${col.rating || 'Verified'}</strong>
            <span>Rating</span>
          </div>
          <div class="ub-college-stat">
            <strong>${col.program}</strong>
            <span>Program</span>
          </div>
          <div class="ub-college-stat ub-college-stat-fee">
            <strong>${col.fee}</strong>
            <span>Fees</span>
          </div>
          <a href="${targetHref}" class="ub-courses-btn">
            <span>Explore</span>
            <span class="ub-courses-btn-arrow" aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </article>
    `;
  }

  function renderUniversityStudioCard(col, coursesHref) {
    const targetHref = col.id ? `./university.php?id=${col.id}` : (coursesHref || './universities.php');
    return `
      <a href="${targetHref}" class="ub-course-card ub-uni-course-card">
        <div class="ub-course-card-inner">
          <div class="ub-course-media">
            <img src="${col.image}" alt="${col.name} campus" class="ub-course-img" loading="lazy" />
            <span class="ub-uni-media-crest">${col.initials}</span>
          </div>
          <div class="ub-course-body">
            <div class="ub-course-pills">
              <span class="ub-course-pill">
                <span class="ub-course-pill-dot" aria-hidden="true"></span>
                <span>${col.stream}</span>
              </span>
              <span class="ub-course-pill">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>${col.city || col.location}</span>
              </span>
              <span class="ub-course-pill">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span>${col.rating || 'NAAC'}</span>
              </span>
            </div>
            <h3 class="ub-course-name">${col.name}</h3>
            <div class="ub-course-subname">${col.program}</div>
            <p class="ub-course-desc">${col.degreeLevel} &middot; ${col.location}</p>
            <div class="ub-course-footer">
              <span class="ub-course-fee-tag">Fee <strong>${col.fee}</strong></span>
              <span class="ub-course-cta">
                <span>View University</span>
                <span class="ub-course-cta-arrow" aria-hidden="true">&#8594;</span>
              </span>
            </div>
          </div>
        </div>
      </a>
    `;
  }

  global.UB_COLLEGES_BY_STREAM = topCollegesData;
  global.UB_ALL_COLLEGES = allCollegesList;
  global.renderCollegeIdeaCard = renderUniversityCard;
  global.renderUniversityStudioCard = renderUniversityStudioCard;
})(window);
