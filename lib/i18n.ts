// Multi-language translations for WAKASAFE
export type Language = 'en' | 'ig' | 'pid';

export const translations = {
  en: {
    // Header & Navigation
    header: {
      title: 'WAKASAFE',
      tagline: 'Know Before You Waka',
      nav: {
        home: 'Home',
        map: 'Live Map',
        report: 'Report Incident',
        advice: 'Route Advice',
        sos: 'Emergency',
        logistics: 'Logistics',
        premium: 'Premium',
      },
    },

    // Hero Section
    hero: {
      title: 'WAKASAFE – Know Before You Waka',
      subtitle: 'Stay safe on Southeast Nigerian roads with real-time incident reports, route advice, and emergency assistance',
      cta: 'Check Road Safety',
      secondaryCta: 'Report an Incident',
    },

    // Home Page Quick Links
    home: {
      features: {
        map: 'Live Safety Map',
        mapDesc: 'See real-time incidents on SE Nigerian roads',
        report: 'Report Incident',
        reportDesc: 'Help others by reporting dangers',
        advice: 'Route Advice',
        adviceDesc: 'Plan safe routes to your destination',
        sos: 'Emergency SOS',
        sosDesc: 'Instant emergency assistance',
      },
      safety: 'Safety Tip',
      learnMore: 'Learn More',
    },

    // Live Feed
    feed: {
      title: 'Live Incident Feed',
      recentIncidents: 'Recent Incidents',
    },

    // Get Started / Registration
    registration: {
      title: 'Get Started with WAKASAFE',
      subtitle: 'Register to receive personalized safety alerts and emergency assistance',
      fullName: 'Full Name',
      phoneNumber: 'Phone Number',
      preferredLanguage: 'Preferred Language',
      emergencyContact: 'Emergency Contact Name',
      emergencyContactPhone: 'Emergency Contact Phone',
      submit: 'Complete Registration',
      confirmation: 'Thank you! You\'re registered – proceed to map',
      english: 'English',
      igbo: 'Igbo',
      pidgin: 'Nigerian Pidgin',
    },

    // Live Map
    map: {
      title: 'Live Safety Map',
      noIncidents: 'No incidents reported',
      incidents: 'Recent Incidents',
      filter: 'Filter by type',
      allTypes: 'All Types',
      legend: {
        safe: 'Safe Zone',
        caution: 'Caution Area',
        danger: 'Danger Zone',
        patrol: 'Police Patrol',
        accident: 'Traffic Accident',
      },
    },

    // Incident Types
    incident: {
      types: {
        kidnapping: 'Kidnapping',
        robbery: 'Armed Robbery',
        suspicious: 'Suspicious Activity',
        checkpoint: 'Illegal Checkpoint',
        fire: 'Fire/Emergency',
        accident: 'Traffic Accident',
        assault: 'Assault',
        patrol: 'Police Patrol',
      },
      details: 'Incident Details',
      location: 'Location',
      time: 'Time',
      description: 'Description',
      severity: 'Severity',
      severe: 'Severe',
      moderate: 'Moderate',
      low: 'Low',
      reported: 'Reported',
      ago: 'ago',
    },

    // Authentication
    auth: {
      signIn: 'Sign In',
      signInDesc: 'Access your WAKASAFE account',
      emailOrPhone: 'Email or Phone Number',
      emailOrPhonePlaceholder: 'example@email.com or 08012345678',
      password: 'Password',
      passwordPlaceholder: 'Enter your password',
      forgotPassword: 'Forgot password?',
      signInButton: 'Sign In',
      signingIn: 'Signing in...',
      noAccount: "Don't have an account?",
      signUp: 'Sign Up',
      loginFailed: 'Login failed. Please try again.',
      requiredFields: 'All fields are required',
    },

    // Incident Reporting
    report: {
      title: 'Report an Incident',
      subtitle: 'Help keep Southeast Nigeria safe by reporting what you see',
      form: {
        type: 'Incident Type',
        typeHelp: 'What type of incident are you reporting?',
        description: 'Description',
        descriptionHelp: 'Provide details about what you observed',
        descriptionPlaceholder: 'Describe the incident in detail...',
        location: 'Location',
        getLocation: 'Use My Current Location',
        submit: 'Submit Report',
        submitting: 'Submitting...',
        success: 'Report submitted successfully!',
        error: 'Failed to submit report. Please try again.',
      },
      confirmation: 'Report submitted – thank you for keeping community safe',
      placeholders: {
        kidnapAttempt: 'Describe suspicious activity that may indicate kidnapping attempts...',
        robbery: 'Report armed robbery or suspicious armed individuals...',
        suspicious: 'Report any suspicious or unusual activity...',
        checkpoint: 'Report illegal checkpoints blocking traffic...',
        fire: 'Report fires, medical emergencies, or other disasters...',
        accident: 'Report traffic accidents, blocked roads, or hazards...',
      },
    },

    // Route Advice
    route: {
      title: 'Route Advice',
      subtitle: 'Plan your journey safely',
      form: {
        origin: 'Starting Point',
        destination: 'Destination',
        submit: 'Get Route Advice',
      },
      results: {
        title: 'Route Options',
        safe: 'Recommended (Safest)',
        fast: 'Fastest Route',
        distance: 'Distance',
        duration: 'Estimated Time',
        warnings: 'Current Warnings',
        avoidZone: 'Avoid this area',
        dangerZone: 'DANGER ZONE - Multiple incidents reported',
        cautionZone: 'CAUTION - Recent suspicious activity',
      },
      cities: [
        'Aba',
        'Umuahia',
        'Owerri',
        'Enugu',
        'Onitsha',
        'Awka',
        'Abakaliki',
      ],
    },

    // Emergency SOS
    sos: {
      button: 'SOS',
      title: 'Emergency SOS',
      subtitle: 'Your location will be sent to emergency services',
      reason: 'What is your emergency?',
      reasons: {
        accident: 'Car Accident',
        robbery: 'Robbery/Theft',
        kidnapping: 'Kidnapping Attempt',
        health: 'Medical Emergency',
        fire: 'Fire/Emergency',
        other: 'Other Emergency',
      },
      sending: 'Sending SOS...',
      sent: 'SOS Sent!',
      yourLocation: 'Your Location',
      emergencyServices: 'Emergency services notified',
      cancel: 'Cancel SOS',
      confirm: 'Confirm SOS',
      countdown: 'Cancel in',
    },

    // Vitals
    vitals: {
      title: 'Vitals Monitor',
      heartRate: 'Heart Rate',
      bloodPressure: 'Blood Pressure',
      bpm: 'BPM',
      status: {
        normal: 'Normal',
        elevated: 'Elevated',
        high: 'High - Alert',
        critical: 'Critical',
      },
      lastUpdate: 'Last updated',
      monitoring: 'Vitals being monitored',
    },

    // Logistics Registration
    logistics: {
      title: 'Logistics Registration',
      subtitle: 'Register your fleet for enhanced safety',
      form: {
        companyName: 'Company Name',
        fleetSize: 'Fleet Size (vehicles)',
        driverContact: 'Primary Driver Contact',
        emergencyManager: 'Emergency Manager Contact',
        emergencyPhone: 'Emergency Phone',
        submit: 'Register Fleet',
        submitting: 'Registering...',
        success: 'Fleet registered successfully!',
        error: 'Registration failed. Please try again.',
      },
    },

    // Premium/Pricing
    premium: {
      title: 'Premium Plans',
      subtitle: 'Upgrade for advanced safety features',
      free: {
        name: 'Free Plan',
        price: 'Free',
        features: [
          'Live incident map',
          'Community reports',
          'Basic route advice',
          'SOS button',
        ],
        cta: 'Current Plan',
      },
      premium: {
        name: 'Premium',
        price: '₦1,500/month',
        trial: '1 month free',
        features: [
          'All Free features',
          'Route diversion alerts',
          'AI incident predictions',
          'Priority SOS response',
          'Vitals monitoring',
          'Advanced analytics',
          'Priority support',
        ],
        cta: 'Start Free Trial',
      },
      business: {
        name: 'Business',
        price: 'Custom',
        features: [
          'All Premium features',
          'Fleet tracking',
          'Dedicated support',
          'Custom integrations',
          'Team management',
          'Advanced reporting',
          'API access',
        ],
        cta: 'Contact Us',
      },
    },

    // Language
    language: {
      label: 'Language',
      english: 'English',
      igbo: 'Igbo',
      pidgin: 'Pidgin',
    },

    // Common
    common: {
      loading: 'Loading...',
      error: 'Error',
      retry: 'Retry',
      close: 'Close',
      cancel: 'Cancel',
      confirm: 'Confirm',
      submit: 'Submit',
      back: 'Back',
      next: 'Next',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      view: 'View',
      required: 'Required field',
      success: 'Success',
      warning: 'Warning',
      info: 'Information',
    },
  },

  ig: {
    // Header & Navigation
    header: {
      title: 'WAKASAFE',
      tagline: 'Mara tupu ka ị na-aga',
      nav: {
        home: 'Ụlọ',
        map: 'Mmepe Ndị Dị Ndụ',
        report: 'Kọọ Ihe Merụrụ Ụzọ',
        advice: 'Ụdị Ụzọ Ziri Ezi',
        sos: 'Ize Ndị Dị Nnukwu',
        logistics: 'Nkwado Ụgbọ',
        premium: 'Premium',
      },
    },

    // Hero Section
    hero: {
      title: 'WAKASAFE – Mara Tupu Ka Ị Na-aga',
      subtitle: 'Nọrọ na-echekwa iwe ụzọ Southeast Nigeria site na rụ ụka dị ndụ, ọmụmụ ụzọ, na enyemaka nsogbu',
      cta: 'Lelee Nchekwa Ụzọ',
      secondaryCta: 'Kọọ Ihe Merụrụ Ụzọ',
    },

    // Home Page Quick Links
    home: {
      features: {
        map: 'Mmepe Nchekwa Ndị Dị Ndụ',
        mapDesc: 'Hụ ihe ndị merụrụ ụzọ ụzọ Southeast Nigeria dị ndụ',
        report: 'Kọọ Ihe Merụrụ Ụzọ',
        reportDesc: 'Nyere ndị ọzọ aka site na ikọọ ihe ọjọọ',
        advice: 'Ụdị Ụzọ Ziri Ezi',
        adviceDesc: 'Zie ụzọ dị mma ka ị na-aga',
        sos: 'Emergency SOS',
        sosDesc: 'Enyemaka ize ndị dị nnukwu ozugbo',
      },
      safety: 'Nkụzi Nchekwa',
      learnMore: 'Mụta Ọzọ',
    },

    // Live Feed
    feed: {
      title: 'Mmepe Ihe Merụrụ Ụzọ Ndị Dị Ndụ',
      recentIncidents: 'Ihe Merụrụ Ụzọ Ndo',
    },

    // Get Started / Registration
    registration: {
      title: 'Malite Site Na WAKASAFE',
      subtitle: 'Ngala ị ga-anweta ọzọ nchekwa na enyemaka nsogbu',
      fullName: 'Aha Ụfọdụ',
      phoneNumber: 'Nọmba Ọkụ',
      preferredLanguage: 'Asụsụ A Mmasị',
      emergencyContact: 'Aha Onye Nkwado Ihe Merụrụ',
      emergencyContactPhone: 'Ọkụ Onye Nkwado Ihe Merụrụ',
      submit: 'Mechaa Ngala',
      confirmation: 'Daalụ! A ngalara gị – gaa na mmepe',
      english: 'Beakọ',
      igbo: 'Igbo',
      pidgin: 'Nigerian Pidgin',
    },

    // Live Map
    map: {
      title: 'Mmepe Nchekwa Ndị Dị Ndụ',
      noIncidents: 'Enwụ ịkọọ ihe merụrụ ụzọ',
      incidents: 'Ihe Merụrụ Ụzọ Ndo',
      filter: 'Kelee site na ụdị',
      allTypes: 'Ụdị Niile',
      legend: {
        safe: 'Mpaghara Dị Mma',
        caution: 'Mpaghara Achọcha',
        danger: 'Mpaghara Ọjọọ',
        patrol: 'Ndị Uwe Ojii',
        accident: 'Ihe Merụrụ Ụgbọ',
      },
    },

    // Incident Types
    incident: {
      types: {
        kidnapping: 'Ijide Mmadụ',
        robbery: 'Ijide Ego',
        suspicious: 'Ihe Makpuru Akpu',
        checkpoint: 'Ebe Mgbochi Nkwụ',
        fire: 'Oku/Ihe Dị Ize',
        accident: 'Ihe Merụrụ Ụgbọ',
        assault: 'Ọnya Arụ',
        patrol: 'Ndị Uwe Ojii',
      },
      details: 'Nkọwa Ihe Merụrụ Ụzọ',
      location: 'Ebe',
      time: 'Oge',
      description: 'Nkọwa',
      severity: 'Ihe Ike',
      severe: 'Nnukwu Ihe',
      moderate: 'Nta Ihe',
      low: 'Ihe Ole',
      reported: 'Akọwara',
      ago: 'gara aga',
    },

    // Authentication
    auth: {
      signIn: 'Banye',
      signInDesc: 'Banye na akaunti WAKASAFE gị',
      emailOrPhone: 'Email ma ọ bụ Nọmba Ọkụ',
      emailOrPhonePlaceholder: 'example@email.com ma ọ bụ 08012345678',
      password: 'Okwu Ọkwa',
      passwordPlaceholder: 'Tụnye okwu ọkwa gị',
      forgotPassword: 'Echefụla okwu ọkwa?',
      signInButton: 'Banye',
      signingIn: 'Na-abanye...',
      noAccount: 'Ọ bụ na ị nweghị akaunti?',
      signUp: 'Debanye',
      loginFailed: 'Ọ dị mkwụ banye. Nwaa ọzọ.',
      requiredFields: 'Ihe niile kwesịrị inwe',
    },

    // Incident Reporting
    report: {
      title: 'Kọọ Ihe Merụrụ Ụzọ',
      subtitle: 'Nyere Southeast Nigeria aka site na ịkọọ ihe ị hụrụ',
      form: {
        type: 'Ụdị Ihe Merụrụ Ụzọ',
        typeHelp: 'Kelee ụdị ihe ị na-akọọ?',
        description: 'Nkọwa',
        descriptionHelp: 'Mee ihe ị hụrụ anya',
        descriptionPlaceholder: 'Kọwa ihe merụrụ ụzọ anya...',
        location: 'Ebe',
        getLocation: 'Jiri Ebe M Ugbu a',
        submit: 'Họpụta Mkpesa',
        submitting: 'Na-ahọpụta...',
        success: 'Akpọpụtachara mkpesa nke ọma!',
        error: 'Ọ dị mkwụ na-ahọpụta mkpesa. Nwaa ọzọ.',
      },
      confirmation: 'Akpọpụtachara mkpesa – daalụ na ichekwa obodo',
      placeholders: {
        kidnapAttempt: 'Kọwa ihe makpuru akpu nke nwere ike ikpamụ njide mmadụ...',
        robbery: 'Kọọ ijide ego ma ọ bụ ndị nwere agha makpuru akpu...',
        suspicious: 'Kọọ ihe ọ bụla makpuru akpu ma ọ bụ ihe ndị makpuru akpu...',
        checkpoint: 'Kọọ ebendo nkwụ n\'ụzọ...',
        fire: 'Kọọ oku, izu ime, ma ọ bụ ihe ndị ọzọ merụrụ...',
        accident: 'Kọọ ihe merụrụ ụgbọ, ụzọ emechiela, ma ọ bụ ihe njọ...',
      },
    },

    // Route Advice
    route: {
      title: 'Ụdị Ụzọ Ziri Ezi',
      subtitle: 'Zie njem gị na ezi ụzọ',
      form: {
        origin: 'Ọrụ Mbụ',
        destination: 'Ebe Ụzọ Rụpụụ',
        submit: 'Nwetara Ụdị Ụzọ Ziri Ezi',
      },
      results: {
        title: 'Ụzọ Ọhụ',
        safe: 'Akwụkwọ Ndị Mma (Nke Kachasị Dị Mma)',
        fast: 'Ụzọ Ọsọ Ọsọ',
        distance: 'Ebe',
        duration: 'Oge Atụ',
        warnings: 'Ịdụ Mma Ugbu a',
        avoidZone: 'Zere ebe a',
        dangerZone: 'MPAGHARA ỌJỌ - Ihe merụrụ ụzọ ọtụtụ akọwara',
        cautionZone: 'ACHỌCHA - Ihe makpuru akpu ndo akọwara',
      },
      cities: [
        'Aba',
        'Umuahia',
        'Owerri',
        'Enugu',
        'Onitsha',
        'Awka',
        'Abakaliki',
      ],
    },

    // Emergency SOS
    sos: {
      button: 'SOS',
      title: 'Emergency SOS',
      subtitle: 'Ebe gị a ga-ezipụ nye ndị nkwado nsogbu',
      reason: 'Kelee ihe ize gị?',
      reasons: {
        accident: 'Ihe Merụrụ Ụgbọ',
        robbery: 'Ijide/Izo Ihe',
        kidnapping: 'Njide Mmadụ',
        health: 'Izu Ime',
        fire: 'Oku/Emergency',
        other: 'Ihe Ize Ọzọ',
      },
      sending: 'Na-ezipụ SOS...',
      sent: 'Ezipụtara SOS!',
      yourLocation: 'Ebe Gị',
      emergencyServices: 'Ndị nkwado nsogbu akwatulatara',
      cancel: 'Kagbuo SOS',
      confirm: 'Kwalupụta SOS',
      countdown: 'Kagbuo na',
    },

    // Vitals
    vitals: {
      title: 'Ebe Obi',
      heartRate: 'Enwu Obi',
      bloodPressure: 'Ike Ọbara',
      bpm: 'Nkeji',
      status: {
        normal: 'Nke Ọma',
        elevated: 'Sitere Elu',
        high: 'Dị Elu - Ido Mma',
        critical: 'Dị Ike Ike',
      },
      lastUpdate: 'Emechachara ndo',
      monitoring: 'Ebe obi na-elekọta',
    },

    // Logistics Registration
    logistics: {
      title: 'Ngala Ngala Ụgbọ',
      subtitle: 'Ngala ụgbọ gị maka nchekwa kacha mma',
      form: {
        companyName: 'Aha Ụlọ Ọrụ',
        fleetSize: 'Ọnụ ọnụ Ụgbọ',
        driverContact: 'Ontakụ Aka Mbu Ọjụ',
        emergencyManager: 'Ontakụ Njikwa Ihe Merụrụ',
        emergencyPhone: 'Imeeli Ihe Merụrụ',
        submit: 'Ngala Ụgbọ',
        submitting: 'Na-agala...',
        success: 'Ngakwaara ụgbọ nke ọma!',
        error: 'Ngala dị mkwụ. Nwaa ọzọ.',
      },
    },

    // Premium/Pricing
    premium: {
      title: 'Atụmaụkọ Ụlọ Ọrụ',
      subtitle: 'Mụnye ego ka i nwee nke ike nchekwa',
      free: {
        name: 'Atụmaụkọ Nkwụ',
        price: 'Nkwụ',
        features: [
          'Mmepe ihe merụrụ ụzọ ndị dị ndụ',
          'Mkpesa ndị obodo',
          'Ụdị ụzọ nke ezi ụzọ',
          'Buton SOS',
        ],
        cta: 'Atụmaụkọ Ugbu a',
      },
      premium: {
        name: 'Premium',
        price: '₦1,500/mwezi',
        trial: 'Ọnwa 1 nkwụ',
        features: [
          'Njirimara niile Atụmaụkọ Nkwụ',
          'Ịdụ mma ụzọ a gbanwere',
          'Ịpụta ihe merụrụ ụzọ AI',
          'Nzaghachi SOS kacha mma',
          'Nlekota Obi',
          'Nkọwa echiche kacha elu',
          'Nkwado kacha mma',
        ],
        cta: 'Malite Ọnwa Nkwụ',
      },
      business: {
        name: 'Ụlọ Ọrụ',
        price: 'Kwa ụkpụ',
        features: [
          'Njirimara niile Premium',
          'Nlekota ụgbọ ngata',
          'Nkwado ọkachamara',
          'Njikọ ụzọ ụkpụrụ',
          'Njikwa otu',
          'Mkpesa echiche kacha elu',
          'Mpụta API',
        ],
        cta: 'Kpọọ Anyị',
      },
    },

    // Language
    language: {
      label: 'Asụsụ',
      english: 'Beakọ',
      igbo: 'Igbo',
      pidgin: 'Pidgin',
    },

    // Common
    common: {
      loading: 'Na-amata...',
      error: 'Njehie',
      retry: 'Nwaa ọzọ',
      close: 'Mechie',
      cancel: 'Kagbuo',
      confirm: 'Kwalupụta',
      submit: 'Họpụta',
      back: 'Azụ',
      next: 'Nke Ọsọ',
      save: 'Zọọ',
      delete: 'Hichapụ',
      edit: 'Emezi',
      view: 'Hụ',
      required: 'Akwụkwọ Dị Mkpa',
      success: 'Jiri Nke Ọma',
      warning: 'Ịdụ Mma',
      info: 'Ozi',
    },
  },

  pid: {
    // Header & Navigation
    header: {
      title: 'WAKASAFE',
      tagline: 'Know Befor You Waka',
      nav: {
        home: 'Home',
        map: 'Map Wey Dey Happen Now',
        report: 'Report Wetin Happen',
        advice: 'Best Way Make You Go',
        sos: 'Emergency',
        logistics: 'Transport Business',
        premium: 'Premium',
      },
    },

    // Hero Section
    hero: {
      title: 'WAKASAFE – Know Befor You Waka',
      subtitle: 'Stay safe on Southeast Nigerian roads wey dey happen now, route wetin safe, and people wey go help',
      cta: 'Check Road Safety',
      secondaryCta: 'Report Wetin Happen',
    },

    // Home Page Quick Links
    home: {
      features: {
        map: 'Map Wey Show Everything',
        mapDesc: 'See wetin dey happen now on SE Nigerian roads',
        report: 'Report Wetin Happen',
        reportDesc: 'Help other people by telling them wetin you see',
        advice: 'Best Way Go Your Place',
        adviceDesc: 'Plan best route go your place',
        sos: 'Emergency Help',
        sosDesc: 'Get help fast fast when emergency happen',
      },
      safety: 'Safety Tip',
      learnMore: 'Learn More',
    },

    // Live Feed
    feed: {
      title: 'Live Wetin Dey Happen Map',
      recentIncidents: 'Wahala Wey Just Happen',
    },

    // Get Started / Registration
    registration: {
      title: 'Start Your Journey With WAKASAFE',
      subtitle: 'Register so you fit get safety alert and people wey go help',
      fullName: 'Your Full Name',
      phoneNumber: 'Phone Number',
      preferredLanguage: 'Language You Like',
      emergencyContact: 'Emergency Contact Person Name',
      emergencyContactPhone: 'Emergency Contact Phone',
      submit: 'Finish Registration',
      confirmation: 'Thanks! You don register – go check map now',
      english: 'English',
      igbo: 'Igbo',
      pidgin: 'Nigerian Pidgin',
    },

    // Live Map
    map: {
      title: 'Map Wey Show Everything',
      noIncidents: 'No wahala report come in yet',
      incidents: 'Wahala Wey Just Happen',
      filter: 'Filter by wetin happen',
      allTypes: 'All Type Wahala',
      legend: {
        safe: 'Safe Place',
        caution: 'Watch Your Back',
        danger: 'Danger Place',
        patrol: 'Police Dey Here',
        accident: 'Vehicle Accident',
      },
    },

    // Incident Types
    incident: {
      types: {
        kidnapping: 'Kidnapping',
        robbery: 'Stealing Money',
        suspicious: 'Wetin No Look Right',
        checkpoint: 'Fake Police',
        fire: 'Fire/Big Emergency',
        accident: 'Vehicle Accident',
        assault: 'Fighting',
        patrol: 'Police Dey Here',
      },
      details: 'Wetin Happen Details',
      location: 'Where',
      time: 'When',
      description: 'Wetin Happen',
      severity: 'How Bad',
      severe: 'Very Bad',
      moderate: 'Small Small',
      low: 'Not So Bad',
      reported: 'Report Come',
      ago: 'ago',
    },

    // Authentication
    auth: {
      signIn: 'Come Inside',
      signInDesc: 'Enter your WAKASAFE account',
      emailOrPhone: 'Email or Phone Number',
      emailOrPhonePlaceholder: 'example@email.com or 08012345678',
      password: 'Your Password',
      passwordPlaceholder: 'Type your password',
      forgotPassword: 'Forget your password?',
      signInButton: 'Come Inside',
      signingIn: 'You dey come...',
      noAccount: 'You get account?',
      signUp: 'Make New Account',
      loginFailed: 'Come inside no work. Try again.',
      requiredFields: 'All place must get something',
    },

    // Incident Reporting
    report: {
      title: 'Report Wetin Happen',
      subtitle: 'Help make Southeast Nigeria safe by telling us wetin you see',
      form: {
        type: 'Wetin Type Happen',
        typeHelp: 'Wetin type wahala you reporting?',
        description: 'Tell Us More',
        descriptionHelp: 'Tell us everything you see happen',
        descriptionPlaceholder: 'Explain wetin happen...',
        location: 'Where Wetin Happen',
        getLocation: 'Use My Location Now',
        submit: 'Send Report',
        submitting: 'Sending...',
        success: 'Your report come in fine!',
        error: 'Report no go through. Try again.',
      },
      confirmation: 'Your report come in – thanks for keeping everyone safe',
      placeholders: {
        kidnapAttempt: 'Tell us if you see wetin look like kidnapping people...',
        robbery: 'Report if armed people stealing or no look right...',
        suspicious: 'Report any wetin no look right or strange...',
        checkpoint: 'Report fake police stop point...',
        fire: 'Report fire, medical emergency or big big problem...',
        accident: 'Report vehicle accident, blocked road or danger...',
      },
    },

    // Route Advice
    route: {
      title: 'Best Way Go Your Place',
      subtitle: 'Plan your travel safe',
      form: {
        origin: 'Where You Starting From',
        destination: 'Where You Going',
        submit: 'Tell Me Best Way Go',
      },
      results: {
        title: 'Way You Can Go',
        safe: 'Best Way (Most Safe)',
        fast: 'Fast Way',
        distance: 'How Far',
        duration: 'How Long Time',
        warnings: 'Wahala Wey Dey Now',
        avoidZone: 'No go this place',
        dangerZone: 'DANGER PLACE - Plenty wahala report come in',
        cautionZone: 'WATCH YOUR BACK - Recent wetin no look right',
      },
      cities: [
        'Aba',
        'Umuahia',
        'Owerri',
        'Enugu',
        'Onitsha',
        'Awka',
        'Abakaliki',
      ],
    },

    // Emergency SOS
    sos: {
      button: 'Emergency',
      title: 'Emergency Help',
      subtitle: 'Your location go reach emergency people',
      reason: 'Wetin type emergency?',
      reasons: {
        accident: 'Vehicle Accident',
        robbery: 'Stealing/Robbery',
        kidnapping: 'Kidnapping',
        health: 'Medical Problem',
        fire: 'Fire/Emergency',
        other: 'Other Emergency',
      },
      sending: 'Sending emergency signal...',
      sent: 'Emergency Signal Sent!',
      yourLocation: 'Your Location',
      emergencyServices: 'Emergency people know already',
      cancel: 'Cancel Emergency',
      confirm: 'Confirm Emergency',
      countdown: 'Cancel in',
    },

    // Vitals
    vitals: {
      title: 'Your Body Check',
      heartRate: 'Heart Beat',
      bloodPressure: 'Blood Pressure',
      bpm: 'Beat Per Minute',
      status: {
        normal: 'Fine Fine',
        elevated: 'Small Small High',
        high: 'High Alert - No Be Good',
        critical: 'E Be Emergency Already',
      },
      lastUpdate: 'Last time check',
      monitoring: 'We dey watch your body',
    },

    // Logistics Registration
    logistics: {
      title: 'Register Your Vehicles',
      subtitle: 'Register your transport for better safety',
      form: {
        companyName: 'Your Business Name',
        fleetSize: 'How Many Vehicle You Get',
        driverContact: 'Main Driver Phone',
        emergencyManager: 'Emergency Contact Person',
        emergencyPhone: 'Emergency Phone Number',
        submit: 'Register Vehicles',
        submitting: 'Registering...',
        success: 'Your vehicles register fine!',
        error: 'Registration no work. Try again.',
      },
    },

    // Premium/Pricing
    premium: {
      title: 'Premium Package',
      subtitle: 'Upgrade get more safety',
      free: {
        name: 'Free Package',
        price: 'Free',
        features: [
          'Map wey show wahala',
          'People report from community',
          'Basic route advice',
          'Emergency button',
        ],
        cta: 'You Dey Use This One',
      },
      premium: {
        name: 'Premium',
        price: '₦1,500/month',
        trial: '1 month free',
        features: [
          'All free features',
          'Alert when road change',
          'AI wey predict trouble',
          'Fast emergency help',
          'Check your body',
          'More information wetin happen',
          'Special support',
        ],
        cta: 'Start Free Month',
      },
      business: {
        name: 'Business',
        price: 'We Talk Price',
        features: [
          'All premium features',
          'Track all your vehicles',
          'Special help',
          'Connect your own system',
          'Manage your team',
          'Full full information',
          'Use our computer system',
        ],
        cta: 'Talk To Us',
      },
    },

    // Language
    language: {
      label: 'Language',
      english: 'English',
      igbo: 'Igbo',
      pidgin: 'Pidgin',
    },

    // Common
    common: {
      loading: 'Loading...',
      error: 'Wetin Go Wrong',
      retry: 'Try Again',
      close: 'Close',
      cancel: 'Cancel',
      confirm: 'Yes Confirm',
      submit: 'Send',
      back: 'Go Back',
      next: 'Next One',
      save: 'Save',
      delete: 'Remove',
      edit: 'Change',
      view: 'See',
      required: 'You Must Fill This',
      success: 'Fine Fine',
      warning: 'Be Careful',
      info: 'Information',
    },
  },
};
