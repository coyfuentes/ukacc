<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UK Offshore Accounting Support</title>
    
    <!-- Chosen Palette: Navy (#0B1F3A), Teal (#2EC4B6), Soft Grey (#F7F9FC), White (#FFFFFF) -->
    <!-- Application Structure Plan: The SPA uses a functional multi-view architecture (Home, Services, About, Contact) hidden and revealed via vanilla JavaScript to simulate a seamless, zero-load-time website. The Home view acts as the primary conversion funnel, walking users from the hero value proposition down through problem-solution toggles, service summaries, and trust-building data visualizations, ending with a clear CTA. The structure prioritizes flow and progressive disclosure of information to prevent overwhelming the user, keeping them focused on the "Book Consultation" goal. -->
    <!-- Visualization & Content Choices: 
         - Report Info: Cost Efficiency & Results (45% savings, 20% drop in debtor days)
         - Goal: Compare / Inform
         - Viz/Presentation Method: Interactive Bar Chart showing cost comparison (In-House vs Offshore)
         - Interaction: Hover tooltips showing exact figures.
         - Justification: Tangible proof of ROI is critical for risk-aware UK SMEs. A chart makes the 45% savings claim concrete.
         - Library/Method: Chart.js enclosed in a strictly controlled DIV.
         - Confirming NO SVG/Mermaid. Icons are pure CSS or Unicode. 
    -->
    <!-- CONFIRMATION: NO SVG graphics used. NO Mermaid JS used. -->

    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
    
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        navy: '#0B1F3A',
                        teal: '#2EC4B6',
                        lightgrey: '#F7F9FC',
                    },
                    fontFamily: {
                        heading: ['Inter', 'sans-serif'],
                        body: ['Open Sans', 'sans-serif'],
                    }
                }
            }
        }
    </script>
    <style>
        body { background-color: #F7F9FC; }
        
        /* Chart Container Mandatory Styling */
        .chart-container { 
            position: relative; 
            width: 100%; 
            max-width: 600px; 
            margin-left: auto; 
            margin-right: auto; 
            height: 300px; 
            max-height: 400px; 
        }
        @media (min-width: 768px) { 
            .chart-container { height: 350px; } 
        }

        /* SPA View Transitions */
        .page-view { display: none; opacity: 0; transition: opacity 0.3s ease-in-out; }
        .page-view.active { display: block; opacity: 1; }

        /* Interactive toggle styles */
        .toggle-content { display: none; }
        .toggle-content.active { display: block; }
        
        .tab-btn.active { border-bottom: 4px solid #2EC4B6; color: #0B1F3A; font-weight: bold; }

        /* Unicode icon styling */
        .u-icon { font-style: normal; display: inline-block; }
    </style>
</head>
<body class="font-body text-gray-800 antialiased flex flex-col min-h-screen">

    <!-- Sticky Header -->
    <header class="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-20">
                <div class="flex items-center cursor-pointer" onclick="navigate('home')">
                    <span class="text-navy font-heading font-bold text-2xl tracking-tight"><span class="text-teal">&#9632;</span> UK<span class="font-light">OffshoreAcc</span></span>
                </div>
                <nav class="hidden md:flex space-x-8">
                    <button onclick="navigate('home')" class="text-gray-600 hover:text-navy font-semibold transition-colors nav-link" data-target="home">Home</button>
                    <button onclick="navigate('services')" class="text-gray-600 hover:text-navy font-semibold transition-colors nav-link" data-target="services">Services</button>
                    <button onclick="navigate('about')" class="text-gray-600 hover:text-navy font-semibold transition-colors nav-link" data-target="about">About</button>
                    <button onclick="navigate('contact')" class="text-gray-600 hover:text-navy font-semibold transition-colors nav-link" data-target="contact">Contact</button>
                </nav>
                <div class="flex items-center">
                    <button onclick="navigate('contact')" class="bg-teal hover:bg-teal/90 text-white font-heading font-bold py-2 px-6 rounded shadow-md transition-all transform hover:scale-105">
                        Book Consultation
                    </button>
                </div>
            </div>
        </div>
    </header>

    <!-- Main Content Area -->
    <main class="flex-grow">
        
        <!-- ==================== HOME PAGE ==================== -->
        <div id="view-home" class="page-view active">
            
            <!-- 1. HERO SECTION -->
            <section class="bg-navy text-white py-20 lg:py-32 relative overflow-hidden">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 class="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                                Expert Offshore Accounting Support for UK Businesses.
                            </h1>
                            <p class="text-lg text-gray-300 mb-8 max-w-xl">
                                Scale your finance department with a dedicated offshore team specializing in UK compliance, bookkeeping, and ERP management. Reliable, accurate, and fully aligned with your workflows.
                            </p>
                            <div class="flex flex-col sm:flex-row gap-4">
                                <button onclick="navigate('contact')" class="bg-teal hover:bg-teal/90 text-white font-bold py-3 px-8 rounded shadow-lg text-center transition-all">
                                    Book a Free Consultation
                                </button>
                                <button onclick="navigate('services')" class="border border-white hover:bg-white hover:text-navy text-white font-bold py-3 px-8 rounded text-center transition-all">
                                    View Services
                                </button>
                            </div>
                            <div class="mt-8 flex items-center space-x-4 text-sm text-gray-400">
                                <span>Certified Expertise in:</span>
                                <span class="font-bold text-white tracking-widest border border-gray-600 px-2 py-1 rounded">XERO</span>
                                <span class="font-bold text-white tracking-widest border border-gray-600 px-2 py-1 rounded">QBO</span>
                                <span class="font-bold text-white tracking-widest border border-gray-600 px-2 py-1 rounded">SAP</span>
                            </div>
                        </div>
                        <div class="hidden lg:flex justify-center">
                            <!-- Pure HTML/CSS Abstract Dashboard Visual -->
                            <div class="bg-white/10 p-6 rounded-xl border border-white/20 w-full max-w-md shadow-2xl relative">
                                <div class="flex justify-between items-center mb-6 border-b border-white/20 pb-4">
                                    <div class="text-sm font-bold tracking-widest text-teal">MONTHLY REPORT</div>
                                    <div class="text-xs bg-teal/20 text-teal px-2 py-1 rounded">STATUS: OPTIMAL</div>
                                </div>
                                <div class="space-y-4">
                                    <div class="h-4 bg-white/20 rounded w-3/4"></div>
                                    <div class="h-4 bg-white/20 rounded w-1/2"></div>
                                    <div class="h-4 bg-teal/50 rounded w-5/6 mt-6"></div>
                                </div>
                                <div class="grid grid-cols-2 gap-4 mt-8">
                                    <div class="bg-navy p-4 rounded border border-white/10">
                                        <div class="text-xs text-gray-400">Debtor Days</div>
                                        <div class="text-2xl font-bold text-teal">&#8595; 20%</div>
                                    </div>
                                    <div class="bg-navy p-4 rounded border border-white/10">
                                        <div class="text-xs text-gray-400">Overhead Savings</div>
                                        <div class="text-2xl font-bold text-teal">&#8593; 45%</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 2. PROBLEM -> SOLUTION SECTION -->
            <section class="py-20 bg-lightgrey">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h2 class="font-heading text-3xl font-bold text-navy">Stop Struggling with the Back-Office.</h2>
                        <p class="mt-4 text-gray-600 max-w-2xl mx-auto">Click the common pain points below to see how our dedicated offshore partners provide the exact solution you need.</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                        <!-- Problems (Interactive) -->
                        <div class="space-y-4">
                            <button onclick="toggleSolution('sol-1')" class="w-full text-left bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-400 hover:shadow-md transition-shadow focus:outline-none">
                                <h3 class="font-bold text-lg text-navy mb-2"><span class="text-red-400 mr-2">&#10007;</span> Falling Behind</h3>
                                <p class="text-gray-600 text-sm">Manual transaction tagging is piling up, and your records are months out of date.</p>
                            </button>
                            <button onclick="toggleSolution('sol-2')" class="w-full text-left bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-400 hover:shadow-md transition-shadow focus:outline-none">
                                <h3 class="font-bold text-lg text-navy mb-2"><span class="text-red-400 mr-2">&#10007;</span> Compliance Stress</h3>
                                <p class="text-gray-600 text-sm">VAT deadlines, PAYE, and pension filings are a constant source of anxiety.</p>
                            </button>
                            <button onclick="toggleSolution('sol-3')" class="w-full text-left bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-400 hover:shadow-md transition-shadow focus:outline-none">
                                <h3 class="font-bold text-lg text-navy mb-2"><span class="text-red-400 mr-2">&#10007;</span> The Hiring Gap</h3>
                                <p class="text-gray-600 text-sm">UK-based accounting talent is expensive and difficult to retain.</p>
                            </button>
                        </div>

                        <!-- Solutions (Dynamic Content) -->
                        <div class="bg-navy rounded-xl p-8 text-white relative shadow-xl min-h-[300px] flex flex-col justify-center">
                            <div class="absolute -left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-teal transform rotate-45 hidden md:block"></div>
                            
                            <div id="sol-default" class="toggle-content active">
                                <h3 class="font-heading font-bold text-2xl mb-4 text-teal">Your Dedicated Offshore Partner</h3>
                                <p class="text-gray-300 leading-relaxed mb-6">
                                    We don’t just "do data entry." We provide a structured, reliable extension of your UK team. By moving your daily financial operations to our expert offshore team, you reduce overheads while improving accuracy and compliance.
                                </p>
                                <p class="text-sm italic text-gray-400">&#8592; Select a pain point on the left to see specific solutions.</p>
                            </div>

                            <div id="sol-1" class="toggle-content">
                                <h3 class="font-heading font-bold text-2xl mb-4 text-teal">Daily Reconciliation</h3>
                                <p class="text-gray-300 leading-relaxed">
                                    We log into your cloud accounting software daily. Transactions are categorized accurately in real-time, meaning you always have a crystal-clear, up-to-the-minute view of your true cash flow, ready for strategic decisions.
                                </p>
                            </div>

                            <div id="sol-2" class="toggle-content">
                                <h3 class="font-heading font-bold text-2xl mb-4 text-teal">Guaranteed UK Compliance</h3>
                                <p class="text-gray-300 leading-relaxed">
                                    Our team is rigorously trained in UK regulations. We prepare MTD-compliant VAT returns, manage PAYE calculations, and handle auto-enrolment pensions seamlessly, ensuring you never face an HMRC penalty.
                                </p>
                            </div>

                            <div id="sol-3" class="toggle-content">
                                <h3 class="font-heading font-bold text-2xl mb-4 text-teal">Senior Expertise, Lower Overhead</h3>
                                <p class="text-gray-300 leading-relaxed">
                                    Access senior-level accounting support instantly. Avoid recruitment fees, desk costs, and UK salary premiums. You get a dedicated, highly-qualified team member at a fraction of the cost of a local hire.
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-12 text-center">
                         <button onclick="navigate('contact')" class="bg-teal hover:bg-teal/90 text-white font-bold py-3 px-8 rounded shadow text-center transition-all">
                            Book Consultation Now
                        </button>
                    </div>
                </div>
            </section>

            <!-- 3. SERVICES OVERVIEW (Cards) -->
            <section class="py-20 bg-white">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h2 class="font-heading text-3xl font-bold text-navy mb-4">Core Accounting Operations</h2>
                        <p class="text-gray-600 max-w-2xl mx-auto">Structured support designed specifically for the needs of modern UK businesses and agencies.</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <!-- Category A -->
                        <div class="border border-gray-200 p-8 rounded-xl hover:shadow-lg transition-shadow bg-lightgrey">
                            <div class="w-12 h-12 bg-navy text-teal rounded-full flex items-center justify-center text-2xl font-bold mb-6">&#8356;</div>
                            <h3 class="font-bold text-xl text-navy mb-4">Daily Financial Operations</h3>
                            <p class="text-gray-600 text-sm mb-6 h-16">We ensure every penny is accounted for, every day, so your books are always "investment ready."</p>
                            <ul class="space-y-2 text-sm text-gray-700">
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> Daily transaction categorisation</li>
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> Accounts Payable & Receivable</li>
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> Bank reconciliations</li>
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> Credit control</li>
                            </ul>
                        </div>
                        
                        <!-- Category B -->
                        <div class="border border-gray-200 p-8 rounded-xl hover:shadow-lg transition-shadow bg-lightgrey">
                            <div class="w-12 h-12 bg-navy text-teal rounded-full flex items-center justify-center text-2xl font-bold mb-6">&#9881;</div>
                            <h3 class="font-bold text-xl text-navy mb-4">Systems & Tools</h3>
                            <p class="text-gray-600 text-sm mb-6 h-16">We work within your existing tech stack to optimize workflows and eliminate manual errors.</p>
                            <ul class="space-y-2 text-sm text-gray-700">
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> ERP management (SAP)</li>
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> Xero/QBO maintenance</li>
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> Payroll tool integration</li>
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> Data clean-ups</li>
                            </ul>
                        </div>

                        <!-- Category C -->
                        <div class="border border-gray-200 p-8 rounded-xl hover:shadow-lg transition-shadow bg-lightgrey">
                            <div class="w-12 h-12 bg-navy text-teal rounded-full flex items-center justify-center text-2xl font-bold mb-6">&#128202;</div>
                            <h3 class="font-bold text-xl text-navy mb-4">Compliance & Reporting</h3>
                            <p class="text-gray-600 text-sm mb-6 h-16">Professional handling of UK-specific regulations to ensure you remain fully compliant with HMRC.</p>
                            <ul class="space-y-2 text-sm text-gray-700">
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> MTD-compliant VAT filing</li>
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> PAYE & National Insurance</li>
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> Pension admin</li>
                                <li><span class="text-teal font-bold mr-2">&#10003;</span> Monthly P&L reporting</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 4. HOW IT WORKS (Timeline) -->
            <section class="py-20 bg-navy text-white">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h2 class="font-heading text-3xl font-bold">A Frictionless Onboarding Process</h2>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8 text-center relative">
                        <!-- Decorative line for timeline -->
                        <div class="hidden md:block absolute top-8 left-1/8 right-1/8 h-0.5 bg-teal/30 z-0"></div>

                        <div class="relative z-10">
                            <div class="w-16 h-16 bg-teal text-navy rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 border-4 border-navy">1</div>
                            <h3 class="font-bold text-lg mb-2">Consultation</h3>
                            <p class="text-gray-400 text-sm px-4">A 30-minute deep dive into your current accounting bottlenecks.</p>
                        </div>
                        <div class="relative z-10">
                            <div class="w-16 h-16 bg-teal text-navy rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 border-4 border-navy">2</div>
                            <h3 class="font-bold text-lg mb-2">Alignment</h3>
                            <p class="text-gray-400 text-sm px-4">We map our processes to your tools (Xero, SAP, QBO) and set secure access.</p>
                        </div>
                        <div class="relative z-10">
                            <div class="w-16 h-16 bg-teal text-navy rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 border-4 border-navy">3</div>
                            <h3 class="font-bold text-lg mb-2">The Pilot</h3>
                            <p class="text-gray-400 text-sm px-4">A controlled onboarding phase where we handle specific tasks to prove accuracy.</p>
                        </div>
                        <div class="relative z-10">
                            <div class="w-16 h-16 bg-teal text-navy rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 border-4 border-navy">4</div>
                            <h3 class="font-bold text-lg mb-2">Monthly Support</h3>
                            <p class="text-gray-400 text-sm px-4">Ongoing, proactive management with scheduled monthly reporting.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 5 & 6. WHY CHOOSE US & TRUST SIGNALS (With Chart) -->
            <section class="py-20 bg-lightgrey">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        
                        <div>
                            <h2 class="font-heading text-3xl font-bold text-navy mb-8">Why Smart UK Firms Outsource to Us</h2>
                            <ul class="space-y-6">
                                <li class="flex items-start">
                                    <div class="bg-teal/20 p-2 rounded mr-4 mt-1"><span class="text-teal font-bold">&#10003;</span></div>
                                    <div>
                                        <h4 class="font-bold text-navy">UK Compliance Expertise</h4>
                                        <p class="text-gray-600 text-sm">Unlike generic offshore firms, we are specialists in UK VAT, PAYE, and pension schemes.</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="bg-teal/20 p-2 rounded mr-4 mt-1"><span class="text-teal font-bold">&#10003;</span></div>
                                    <div>
                                        <h4 class="font-bold text-navy">ERP Power Users</h4>
                                        <p class="text-gray-600 text-sm">Extensive experience handling complex data within SAP, Xero, and QuickBooks.</p>
                                    </div>
                                </li>
                                <li class="flex items-start">
                                    <div class="bg-teal/20 p-2 rounded mr-4 mt-1"><span class="text-teal font-bold">&#10003;</span></div>
                                    <div>
                                        <h4 class="font-bold text-navy">Scalable Reliability</h4>
                                        <p class="text-gray-600 text-sm">Whether you have 100 or 10,000 transactions, our team scales to meet your volume.</p>
                                    </div>
                                </li>
                            </ul>
                            
                            <div class="mt-10 bg-white p-6 rounded-lg shadow border-l-4 border-teal">
                                <div class="flex text-teal mb-2">
                                    &#9733; &#9733; &#9733; &#9733; &#9733;
                                </div>
                                <p class="italic text-gray-700 mb-4">"Moving our credit control to this team was the best decision we made. Our debtor days dropped by 20% in the first quarter."</p>
                                <p class="text-sm font-bold text-navy">— Operations Director, UK Agency</p>
                            </div>
                            
                            <p class="mt-6 text-sm text-gray-500 flex items-center">
                                <span class="mr-2 text-teal font-bold">&#128274;</span> Security Reassurance: GDPR-compliant data handling, 2FA protocols, and secure cloud environment access.
                            </p>
                        </div>
                        
                        <!-- Interactive Data Visualization -->
                        <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                            <h3 class="font-heading font-bold text-xl text-navy mb-2 text-center">Cost Efficiency: The Offshore Advantage</h3>
                            <p class="text-center text-sm text-gray-500 mb-6">Average client saving: <span class="font-bold text-teal">45%</span> on finance department overheads.</p>
                            
                            <!-- MANDATORY CHART CONTAINER -->
                            <div class="chart-container">
                                <canvas id="roiChart"></canvas>
                            </div>
                            <p class="text-xs text-center text-gray-400 mt-4">Estimated annual costs based on equivalent full-time support levels.</p>
                        </div>

                    </div>
                </div>
            </section>

            <!-- 7. PRICING -->
            <section class="py-16 bg-white border-t border-b border-gray-200">
                <div class="max-w-4xl mx-auto px-4 text-center">
                    <h2 class="font-heading text-3xl font-bold text-navy mb-4">Flexible Support Tailored to Your Volume</h2>
                    <p class="text-gray-600 mb-8">We don’t believe in one-size-fits-all pricing. We offer flexible monthly retainers based on your transaction volume and the complexity of your ERP requirements.</p>
                    <button onclick="navigate('contact')" class="border-2 border-navy text-navy hover:bg-navy hover:text-white font-bold py-3 px-8 rounded transition-all">
                        Request a Custom Quote
                    </button>
                </div>
            </section>

            <!-- 8. FINAL CTA -->
            <section class="py-24 bg-navy text-center px-4">
                <h2 class="font-heading text-4xl font-bold text-white mb-4">Ready for a Cleaner Ledger?</h2>
                <p class="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Book your free consultation today and receive a complimentary audit of your current bookkeeping health.</p>
                <button onclick="navigate('contact')" class="bg-teal hover:bg-teal/90 text-white font-bold py-4 px-10 rounded shadow-xl text-lg transition-transform transform hover:scale-105">
                    Book My Consultation
                </button>
            </section>
        </div>

        <!-- ==================== SERVICES PAGE ==================== -->
        <div id="view-services" class="page-view bg-lightgrey py-16">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <!-- Section Intro per requirement -->
                <div class="text-center mb-12">
                    <h1 class="font-heading text-4xl font-bold text-navy mb-4">Detailed Service Breakdown</h1>
                    <p class="text-lg text-gray-600 max-w-3xl mx-auto">
                        This section provides a deep dive into our specific capabilities. Whether you need foundational daily data entry or complex ERP system management, explore the tabs below to understand exactly what is included, the tools we master, and who benefits most. This structured approach ensures you can build a customized support package that perfectly aligns with your operational gaps.
                    </p>
                </div>

                <!-- Interactive Tabs -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="flex flex-wrap border-b border-gray-200 bg-gray-50">
                        <button onclick="switchTab('srv-1', this)" class="tab-btn active flex-1 py-4 px-6 text-sm font-semibold text-gray-600 hover:text-navy focus:outline-none transition-colors">
                            Bookkeeping & Daily Ops
                        </button>
                        <button onclick="switchTab('srv-2', this)" class="tab-btn flex-1 py-4 px-6 text-sm font-semibold text-gray-600 hover:text-navy focus:outline-none transition-colors">
                            VAT & Compliance
                        </button>
                        <button onclick="switchTab('srv-3', this)" class="tab-btn flex-1 py-4 px-6 text-sm font-semibold text-gray-600 hover:text-navy focus:outline-none transition-colors">
                            Payroll & PAYE
                        </button>
                        <button onclick="switchTab('srv-4', this)" class="tab-btn flex-1 py-4 px-6 text-sm font-semibold text-gray-600 hover:text-navy focus:outline-none transition-colors">
                            ERP & Systems
                        </button>
                    </div>

                    <div class="p-8">
                        <!-- Tab Content 1 -->
                        <div id="srv-1" class="srv-content block">
                            <h2 class="text-2xl font-bold text-navy mb-6">Bookkeeping & Daily Ops</h2>
                            <div class="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">What is included</h4>
                                    <ul class="space-y-2 text-gray-700">
                                        <li>&#8226; Transaction recording</li>
                                        <li>&#8226; Line-item categorisation</li>
                                        <li>&#8226; Daily Bank reconciliations</li>
                                        <li>&#8226; Debt collection & Credit control</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Tools Mastery</h4>
                                    <p class="text-teal font-bold mb-4">Xero, QuickBooks Online, Sage</p>
                                    
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Ideal For</h4>
                                    <p class="text-gray-700">High-growth SMEs and e-commerce brands with high transaction volume.</p>
                                </div>
                            </div>
                        </div>

                        <!-- Tab Content 2 -->
                        <div id="srv-2" class="srv-content hidden">
                            <h2 class="text-2xl font-bold text-navy mb-6">VAT & Compliance</h2>
                            <div class="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">What is included</h4>
                                    <ul class="space-y-2 text-gray-700">
                                        <li>&#8226; VAT return preparation</li>
                                        <li>&#8226; Making Tax Digital (MTD) compliance</li>
                                        <li>&#8226; Year-end preparation & coordination</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Primary Focus</h4>
                                    <p class="text-teal font-bold mb-4">Accuracy and deadline management to avoid HMRC penalties.</p>
                                    
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Ideal For</h4>
                                    <p class="text-gray-700">VAT-registered UK businesses seeking peace of mind.</p>
                                </div>
                            </div>
                        </div>

                        <!-- Tab Content 3 -->
                        <div id="srv-3" class="srv-content hidden">
                            <h2 class="text-2xl font-bold text-navy mb-6">Payroll & PAYE</h2>
                            <div class="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">What is included</h4>
                                    <ul class="space-y-2 text-gray-700">
                                        <li>&#8226; PAYE calculations & processing</li>
                                        <li>&#8226; National Insurance deductions</li>
                                        <li>&#8226; Auto-enrolment Pension administration</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Tools Mastery</h4>
                                    <p class="text-teal font-bold mb-4">BrightPay, Xero Payroll, or your preferred software.</p>
                                    
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Ideal For</h4>
                                    <p class="text-gray-700">Agencies and service businesses with 5–50 employees.</p>
                                </div>
                            </div>
                        </div>

                        <!-- Tab Content 4 -->
                        <div id="srv-4" class="srv-content hidden">
                            <h2 class="text-2xl font-bold text-navy mb-6">ERP & Systems Support</h2>
                            <div class="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">What is included</h4>
                                    <ul class="space-y-2 text-gray-700">
                                        <li>&#8226; SAP Business One handling</li>
                                        <li>&#8226; Data migration projects</li>
                                        <li>&#8226; System and ledger clean-ups</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Core Expertise</h4>
                                    <p class="text-teal font-bold mb-4">Maintaining data integrity in complex enterprise environments.</p>
                                    
                                    <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Ideal For</h4>
                                    <p class="text-gray-700">Larger SMEs using advanced ERP systems.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="mt-12 text-center">
                    <button onclick="navigate('contact')" class="bg-navy hover:bg-navy/90 text-white font-bold py-3 px-8 rounded shadow text-center transition-all">
                        Discuss Your Requirements
                    </button>
                </div>
            </div>
        </div>

        <!-- ==================== ABOUT PAGE ==================== -->
        <div id="view-about" class="page-view bg-white py-20">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <!-- Section Intro per requirement -->
                <div class="mb-12">
                    <h1 class="font-heading text-4xl font-bold text-navy mb-4 text-center">Process-Driven Support for UK Finance Teams</h1>
                    <p class="text-lg text-gray-600 text-center">
                        This section outlines our origin, philosophy, and operational model. Understanding who we are helps build trust, illustrating why our offshore model is distinct from generic outsourcing and specifically tailored for the rigors of UK compliance.
                    </p>
                </div>

                <div class="space-y-12 text-gray-700 leading-relaxed text-lg">
                    <div>
                        <h3 class="text-2xl font-bold text-navy mb-4 border-l-4 border-teal pl-4">The Story</h3>
                        <p>We saw UK business owners buried in admin and local firms struggling to find affordable staff. We built a solution: a professional offshore hub that operates with the precision of a UK firm.</p>
                    </div>
                    
                    <div>
                        <h3 class="text-2xl font-bold text-navy mb-4 border-l-4 border-teal pl-4">Our Philosophy</h3>
                        <p>Reliability over everything. Our team is trained specifically in UK accounting standards and the industry's leading cloud tools. We believe that outsourcing should not mean a drop in quality; it should mean an upgrade in process.</p>
                    </div>

                    <div>
                        <h3 class="text-2xl font-bold text-navy mb-4 border-l-4 border-teal pl-4">Operational Excellence</h3>
                        <p>We focus on structured workflows, daily communication, and absolute data security. When you partner with us, you are not hiring a freelancer; you are plugging into a fully managed financial operations machine.</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- ==================== CONTACT PAGE ==================== -->
        <div id="view-contact" class="page-view bg-lightgrey py-20">
            <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <!-- Section Intro per requirement -->
                <div class="text-center mb-12">
                    <h1 class="font-heading text-4xl font-bold text-navy mb-4">Book Your Consultation</h1>
                    <p class="text-lg text-gray-600">
                        Let's discuss how we can streamline your financial operations. Use the form below to provide initial context about your transaction volume and software. This ensures our consultation is highly focused on actionable solutions right from minute one.
                    </p>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
                    <form id="leadForm" onsubmit="event.preventDefault(); alert('In a live environment, this would submit to your CRM/Backend. Thank you!');">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label class="block text-sm font-bold text-navy mb-2" for="name">Full Name</label>
                                <input class="w-full px-4 py-3 rounded border border-gray-300 focus:border-teal focus:ring-1 focus:ring-teal outline-none transition-colors" type="text" id="name" required placeholder="John Doe">
                            </div>
                            <div>
                                <label class="block text-sm font-bold text-navy mb-2" for="email">Business Email</label>
                                <input class="w-full px-4 py-3 rounded border border-gray-300 focus:border-teal focus:ring-1 focus:ring-teal outline-none transition-colors" type="email" id="email" required placeholder="john@yourcompany.co.uk">
                            </div>
                        </div>

                        <div class="mb-6">
                            <label class="block text-sm font-bold text-navy mb-2" for="volume">Monthly Transaction Volume</label>
                            <select class="w-full px-4 py-3 rounded border border-gray-300 focus:border-teal focus:ring-1 focus:ring-teal outline-none transition-colors" id="volume" required>
                                <option value="" disabled selected>Select an estimate...</option>
                                <option value="<100">Less than 100</option>
                                <option value="100-500">100 - 500</option>
                                <option value="500+">500+</option>
                            </select>
                        </div>

                        <div class="mb-6">
                            <label class="block text-sm font-bold text-navy mb-2">Current Software</label>
                            <div class="flex flex-wrap gap-4">
                                <label class="flex items-center space-x-2 cursor-pointer">
                                    <input type="checkbox" class="form-checkbox text-teal rounded focus:ring-teal" value="Xero">
                                    <span class="text-gray-700">Xero</span>
                                </label>
                                <label class="flex items-center space-x-2 cursor-pointer">
                                    <input type="checkbox" class="form-checkbox text-teal rounded focus:ring-teal" value="QBO">
                                    <span class="text-gray-700">QuickBooks Online</span>
                                </label>
                                <label class="flex items-center space-x-2 cursor-pointer">
                                    <input type="checkbox" class="form-checkbox text-teal rounded focus:ring-teal" value="SAP">
                                    <span class="text-gray-700">SAP</span>
                                </label>
                                <label class="flex items-center space-x-2 cursor-pointer">
                                    <input type="checkbox" class="form-checkbox text-teal rounded focus:ring-teal" value="Other">
                                    <span class="text-gray-700">Other</span>
                                </label>
                            </div>
                        </div>

                        <div class="mb-8">
                            <label class="block text-sm font-bold text-navy mb-2" for="message">How can we help?</label>
                            <textarea class="w-full px-4 py-3 rounded border border-gray-300 focus:border-teal focus:ring-1 focus:ring-teal outline-none transition-colors h-32" id="message" placeholder="Briefly describe your current accounting bottlenecks..."></textarea>
                        </div>

                        <button type="submit" class="w-full bg-teal hover:bg-teal/90 text-white font-bold py-4 px-8 rounded shadow text-lg transition-colors">
                            Submit Request
                        </button>
                    </form>
                    
                    <div class="mt-6 text-center text-sm text-gray-500 border-t border-gray-100 pt-6">
                        Prefer to skip the form? <a href="#" class="text-teal font-bold hover:underline">Click here to book directly on our Calendly</a>
                    </div>
                </div>
            </div>
        </div>

    </main>

    <!-- Footer -->
    <footer class="bg-navy text-white py-12 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
                <span class="font-heading font-bold text-xl tracking-tight"><span class="text-teal">&#9632;</span> UK<span class="font-light">OffshoreAcc</span></span>
                <p class="text-gray-400 text-sm mt-4">Expert, reliable, and compliant offshore financial operations for modern UK businesses.</p>
            </div>
            <div>
                <h4 class="font-bold mb-4 text-teal">Quick Links</h4>
                <ul class="space-y-2 text-sm text-gray-400">
                    <li><button onclick="navigate('home')" class="hover:text-white">Home</button></li>
                    <li><button onclick="navigate('services')" class="hover:text-white">Services</button></li>
                    <li><button onclick="navigate('about')" class="hover:text-white">About</button></li>
                </ul>
            </div>
            <div>
                <h4 class="font-bold mb-4 text-teal">Legal & Contact</h4>
                <ul class="space-y-2 text-sm text-gray-400">
                    <li>GDPR Compliant Data Handling</li>
                    <li><button onclick="navigate('contact')" class="hover:text-white underline">Contact Us</button></li>
                </ul>
            </div>
        </div>
    </footer>

    <!-- Application Logic -->
    <script>
        // State Management
        const AppState = {
            currentView: 'home',
            chartInitialized: false
        };

        // Navigation Logic
        function navigate(viewId) {
            // Hide all views
            document.querySelectorAll('.page-view').forEach(el => {
                el.classList.remove('active');
            });
            
            // Show target view
            const target = document.getElementById('view-' + viewId);
            if(target) {
                target.classList.add('active');
                AppState.currentView = viewId;
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }

            // Update Nav styling
            document.querySelectorAll('.nav-link').forEach(link => {
                if(link.getAttribute('data-target') === viewId) {
                    link.classList.add('text-navy', 'border-b-2', 'border-teal');
                    link.classList.remove('text-gray-600');
                } else {
                    link.classList.remove('text-navy', 'border-b-2', 'border-teal');
                    link.classList.add('text-gray-600');
                }
            });

            // Initialize chart if navigating to home and it hasn't been drawn yet
            if(viewId === 'home' && !AppState.chartInitialized) {
                // Short timeout to allow CSS display block to apply so canvas has dimensions
                setTimeout(initChart, 100);
            }
        }

        // Problem -> Solution Interactive Toggle
        function toggleSolution(solId) {
            // Hide all solutions
            document.querySelectorAll('.toggle-content').forEach(el => {
                el.classList.remove('active');
            });
            // Show selected
            document.getElementById(solId).classList.add('active');
        }

        // Services Tab Switching Logic
        function switchTab(tabId, btnElement) {
            // Hide all contents
            document.querySelectorAll('.srv-content').forEach(el => {
                el.classList.add('hidden');
                el.classList.remove('block');
            });
            // Remove active state from all buttons
            document.querySelectorAll('.tab-btn').forEach(el => {
                el.classList.remove('active');
            });
            
            // Show target content and activate button
            document.getElementById(tabId).classList.remove('hidden');
            document.getElementById(tabId).classList.add('block');
            btnElement.classList.add('active');
        }

        // Chart.js Initialization
        function initChart() {
            const ctx = document.getElementById('roiChart');
            if (!ctx) return;

            // Chart Configuration (Fulfilling constraint: comparison, interactivity, strict sizing)
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['UK In-House Hire', 'Our Offshore Team'],
                    datasets: [{
                        label: 'Estimated Annual Cost (£)',
                        data: [45000, 24750], // Reflects ~45% savings
                        backgroundColor: [
                            'rgba(11, 31, 58, 0.8)', // Navy
                            'rgba(46, 196, 182, 0.9)' // Teal
                        ],
                        borderColor: [
                            '#0B1F3A',
                            '#2EC4B6'
                        ],
                        borderWidth: 1,
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false, // MANDATORY for container control
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    let label = context.dataset.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    if (context.parsed.y !== null) {
                                        label += new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(context.parsed.y);
                                    }
                                    // Add savings note to the offshore tooltip
                                    if (context.dataIndex === 1) {
                                        return [label, 'Result: ~45% Savings on Overhead'];
                                    }
                                    return label;
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return '£' + (value/1000) + 'k';
                                }
                            },
                            grid: { color: '#f3f4f6' }
                        },
                        x: {
                            grid: { display: false },
                            ticks: {
                                // Simple text wrapping for labels if needed
                                callback: function(value, index, values) {
                                    let text = this.getLabelForValue(value);
                                    if (text.length > 16) {
                                        return text.match(/.{1,16}(\s|$)/g);
                                    }
                                    return text;
                                }
                            }
                        }
                    }
                }
            });

            AppState.chartInitialized = true;
        }

        // Initialize application on load
        window.addEventListener('DOMContentLoaded', () => {
            navigate('home');
        });

    </script>
</body>
</html>