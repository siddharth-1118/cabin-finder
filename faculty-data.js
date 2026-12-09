(function (global) {
  'use strict';

  var STORAGE_KEY = 'srm_faculty_finder_saved';

  var FACULTY_LIST = [
    {
      id: 'anitha-krishnan',
      name: 'Dr. Anitha Krishnan',
      shortName: 'Dr. Anitha Krishnan',
      designation: 'Associate Professor',
      department: 'CINTEL',
      departmentFull: 'Department of Computational Intelligence · CINTEL',
      building: 'Tech Park',
      floor: '8th Floor',
      cabin: 'Cabin 804',
      availability: 'Available now · Mon to Fri, 10:00 AM to 4:00 PM',
      verified: 'Last verified: Aug 2026',
      phone: '+914427417000',
      email: 'anitha.k@srmist.edu.in',
      photo: 'https://lh3.googleusercontent.com/aida/ALJJyrAuWrDeYXai_Xa4scPCYIZFp9mS3m-nbJ39sjnSNL95DM2LtYjxX9OEHf-V1vDyjWI8CIjqMmuf-XHwelCU9WZAjrYecP2mqAX0vlHxpyikcZ5-3aW8r3OP1qqWYN_-oojJGypKUCXhLsyuWYBw8l-jKUyd3q7Zxeim2RCshHdN96KRwa8vb0zFsH-IsFHaPBseulRXzcFRBUX3nhvIMaXBaZmBgDmaT-pRHTSeVJi3wLy__gW98AlW',
      about: 'Faculty advisor for third-year B.Tech CINTEL students and coordinator for the Embedded Vision Lab at Tech Park. Available for project reviews and academic mentoring during office hours.',
      tags: ['Machine Learning', 'Computer Vision', 'IoT'],
      directions: [
        'Enter Tech Park main lobby from the Clock Tower walkway.',
        'Take the central elevator bank to the 8th Floor.',
        'Turn right out of the lift lobby and walk past Lab 802 to Cabin 804.'
      ],
      publications: [
        { title: 'Edge AI for Smart Campus Occupancy', venue: 'IEEE Access · 2025', icon: 'book' },
        { title: 'Low-Power Vision Nodes for Indoor Navigation', venue: 'ACM SenSys Workshop · 2024', icon: 'file' }
      ],
      totalPublications: 14
    },
    {
      id: 'ramesh-subramanian',
      name: 'Dr. Ramesh Subramanian',
      shortName: 'Dr. Ramesh S.',
      designation: 'Professor',
      department: 'CTECH',
      departmentFull: 'Department of Computing Technologies · CTECH',
      building: 'UB Block',
      floor: '4th Floor',
      cabin: 'Cabin 412',
      availability: 'Available now · Mon to Fri, 9:30 AM to 3:30 PM',
      verified: 'Last verified: Aug 2026',
      phone: '+914427417012',
      email: 'ramesh.s@srmist.edu.in',
      photo: 'https://lh3.googleusercontent.com/aida/ALJJyrCBvFChFDyLqmEh2cZqIwUm5_CftGwTzfQ8d83XdnQsTI9orAj321tLHymnOjzJo-lScsSUWfVOd10sk7uToiwHZhzDEiw6F4VxbLAPM4JjHHnVdeABxNBVVYJouxxixtCMdrW23XNsCQgMzJa63sv3uVqo_94BluuRRXcSRVoj1gHGOsCnZFVwI95cHoaRcO_jvYWcHCpo0QuW37tAzFtfOz1Ysv-wcr-r0z3dOCfJgnF0jr140C6y',
      about: 'Professor of Distributed Systems and Cloud Computing in CTECH. Leads the Scalable Systems research group and supervises capstone projects on Kubernetes and edge orchestration.',
      tags: ['Distributed Systems', 'Cloud Native', 'Compilers'],
      directions: [
        'Enter the University Building (UB Block) through the South Atrium.',
        'Use the east-wing elevators or stairs to reach the 4th Floor.',
        'Follow the CTECH Faculty Wing signage to Cabin 412 on the left.'
      ],
      publications: [
        { title: 'Deterministic Scheduling for Multi-Tenant Serverless Clusters', venue: 'IEEE Cloud · 2025', icon: 'book' },
        { title: 'Zero-Copy IPC in Microkernel Runtimes', venue: 'USENIX ATC · 2024', icon: 'file' }
      ],
      totalPublications: 27
    },
    {
      id: 'priya-venkatesh',
      name: 'Dr. Priya Venkatesh',
      shortName: 'Dr. Priya Venkatesh',
      designation: 'Assistant Professor',
      department: 'DSBS',
      departmentFull: 'Department of Data Science & Business Systems · DSBS',
      building: 'Tech Park 2',
      floor: '2nd Floor',
      cabin: 'Cabin 209',
      availability: 'In class until 2:00 PM · Mon to Fri, 2:00 PM to 5:00 PM',
      verified: 'Last verified: Jul 2026',
      phone: '+914427417089',
      email: 'priya.v@srmist.edu.in',
      photo: 'https://lh3.googleusercontent.com/aida/ALJJyrALCV3zOWC-aSwqY6IdkQh0uxGFXqPxBqwyeuRW1RKG4gyBTBTLxa7eCrbPSL8V0RB1pXY0yL7V0bMxpDyLQ0dt9CgdNEpJYIdjjHyRAzlZBWKmplpan2uriqCFKlpfl2k9A_yc5dr2AlB__OPXVLTPUXLFrwGloZldI0cFhaAujSkclL5LGaGR3HDRHH4e3qf345J-fsodt2SVyD3-mIj1Hf6xb2pS8whRzJdP-wl6oNlVpert',
      about: 'Assistant Professor specializing in Applied Econometrics, Time-Series Forecasting, and Graph Analytics. Coordinates industry-sponsored data science hackathons for DSBS.',
      tags: ['Data Science', 'Time Series', 'Graph ML'],
      directions: [
        'Walk past Tech Park 1 toward the Tech Park 2 glass entrance.',
        'Take the main staircase or lift to the 2nd Floor.',
        'Cabin 209 is the third door along the north corridor.'
      ],
      publications: [
        { title: 'Temporal Graph Attention for Supply Chain Resilience', venue: 'KDD Applied Track · 2025', icon: 'book' },
        { title: 'Interpretable Credit Risk Scoring with SHAP Ensembles', venue: 'Expert Systems · 2024', icon: 'file' }
      ],
      totalPublications: 9
    },
    {
      id: 'deepa-sundaram',
      name: 'Dr. Deepa Sundaram',
      shortName: 'Dr. Deepa Sundaram',
      designation: 'Associate Professor',
      department: 'NWC',
      departmentFull: 'Department of Networking & Communications · NWC',
      building: 'Biotech Block',
      floor: '5th Floor',
      cabin: 'Cabin 518',
      availability: 'Available now · Mon to Fri, 10:30 AM to 4:30 PM',
      verified: 'Last verified: Aug 2026',
      phone: '+914427417118',
      email: 'deepa.s@srmist.edu.in',
      photo: 'https://lh3.googleusercontent.com/aida/ALJJyrBdlsJ1eqOP_B-P7oEaH3PYXj7DR0YYqX5OfQl9p8hdZKQjlWOusyHPcftPc30qdwJ_SbLh0ENT-MjoyfJ5GB8e7ATnM-thHoJIrM20ncve1flrVi1IgLMYBn_9_szs9-0WetXwIp1jC72j7nGLmkJnGW6eKMBSmiVUCvhoa8hHtu7FFGG6DYuQp9mJ_hfp4mLMzxbfEJoDX1ccMlsNUcjlNrhn-urGlENpm40HCQ0lVXqutUkTZw',
      about: 'Associate Professor in NWC focusing on 6G Wireless Networks, Software-Defined Networking, and IoT Security. Mentors undergraduate honors students in the Next-Gen Comm Lab.',
      tags: ['5G / 6G', 'Network Security', 'SDN'],
      directions: [
        'Enter Biotech Block via the Main Courtyard entrance.',
        'Take the central lift to the 5th Floor.',
        'Turn left past the NWC Seminar Hall to find Cabin 518.'
      ],
      publications: [
        { title: 'Lightweight Mutual Authentication for 6G Vehicular Slices', venue: 'IEEE IoT Journal · 2025', icon: 'book' },
        { title: 'Adaptive P4 Telemetry for Campus SD-WANs', venue: 'ACM CoNEXT · 2024', icon: 'file' }
      ],
      totalPublications: 19
    }
  ];

  function getSavedIds() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function setSavedIds(ids) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (e) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function isSaved(id) {
    return getSavedIds().indexOf(id) !== -1;
  }

  function toggleSaved(id) {
    var ids = getSavedIds();
    var idx = ids.indexOf(id);
    if (idx === -1) {
      ids.push(id);
    } else {
      ids.splice(idx, 1);
    }
    setSavedIds(ids);
    return idx === -1;
  }

  function getFacultyById(id) {
    for (var i = 0; i < FACULTY_LIST.length; i += 1) {
      if (FACULTY_LIST[i].id === id) return FACULTY_LIST[i];
    }
    return FACULTY_LIST[0];
  }

  global.SRMFacultyData = {
    list: FACULTY_LIST,
    getById: getFacultyById,
    getSavedIds: getSavedIds,
    isSaved: isSaved,
    toggleSaved: toggleSaved
  };
})(window);
