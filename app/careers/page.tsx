'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Mail, MapPin, Send, Loader2, Briefcase, ArrowLeft, Clock, MonitorPlay, ChevronRight, Award, Sparkles } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

// Define the Job interface
interface Job {
    id: string;
    title: string;
    type: 'Full-Time' | 'Trainers' | 'Internship';
    location: string;
    department: string;
    description: string;
    responsibilities: string[];
    requirements: string[];
    mission?: string;
    tags?: string[];
    duration?: string;
    benefits?: string[];
}

// Mock data for available roles
const jobsList: Job[] = [
    {
        id: 'growth-outreach-intern',
        title: 'Growth & Outreach Associate — Intern',
        type: 'Internship',
        location: 'Bareddys Private Limited',
        department: 'Growth & Outreach',
        mission: 'Start conversations. Build connections. Create opportunities.',
        tags: ['Sales', 'Communication', 'Lead Generation', 'Partnerships'],
        duration: '1–3 Months',
        description: "We're looking for someone who can communicate confidently, pitch ideas, connect with the right people, and turn cold leads into meaningful business conversations. You'll work on outreach to colleges, institutions, companies, and other potential partners across our business initiatives.",
        responsibilities: [
            'Make outbound calls to colleges, universities, businesses, and relevant prospects.',
            'Explain our programs, services, events, and business offerings clearly and confidently.',
            'Identify the right decision-makers and understand their requirements.',
            'Generate leads, follow up on inquiries, schedule meetings, and support conversions.',
            'Handle basic objections and communicate the value of our offerings.',
            'Maintain call logs, lead sheets, and follow-up records.',
            'Work with the team to improve outreach strategies and achieve measurable results.'
        ],
        requirements: [
            'Confident communicators who aren\'t afraid to pick up the phone.',
            'People who can persuade, explain, listen, and think on their feet.',
            'Students or freshers interested in sales, marketing, business development, or entrepreneurship.',
            'Candidates comfortable using Google Sheets and basic digital tools.'
        ],
        benefits: [
            'Real-world sales experience and professional business communication skills.',
            'Direct exposure to institutional decision-makers and business leaders.',
            'Hands-on experience contributing directly to actual business growth.',
            'Internship certificate upon successful completion.'
        ]
    },
    {
        id: 'market-intel-research-intern',
        title: 'Market Intelligence & Research Associate — Intern',
        type: 'Internship',
        location: 'Bareddys Private Limited',
        department: 'Market Intelligence & Analytics',
        mission: 'Find the data. Decode the market. Spot the opportunity.',
        tags: ['Data Mining', 'Market Research', 'Analytics', 'Opportunity Mapping'],
        duration: '1–3 Months',
        description: "We're looking for a curious, analytical thinker who enjoys researching, investigating, connecting information, and uncovering opportunities. You'll help us build reliable databases, understand markets, research competitors, and find the information the business needs to make better decisions.",
        responsibilities: [
            'Research colleges, companies, institutions, potential clients, sponsors, and business opportunities.',
            'Prepare concise research reports, comparison sheets, and actionable recommendations.',
            'Build and maintain verified databases and prospect mapping trackers.',
            'Analyze market trends, competitor intelligence, and emerging partnership opportunities.'
        ],
        requirements: [
            'Curious minds who enjoy digging deeper and finding answers.',
            'Candidates with logical thinking and strong attention to detail.',
            'Students or freshers interested in market research, analytics, business intelligence, or strategy.',
            'People comfortable with spreadsheets and online research; familiarity with AI tools is a plus.'
        ],
        benefits: [
            'Hands-on research and data analysis experience.',
            'Professional database-building skills and market intelligence exposure.',
            'Direct exposure to business strategy and decision-making.',
            'Tangible research projects for your portfolio and internship certificate.'
        ]
    },
    {
        id: 'hr-intern-1',
        title: 'HR Intern',
        type: 'Internship',
        location: 'Bangalore (Hybrid)',
        department: 'Human Resources',
        description: 'We are looking for a motivated HR Intern to support our HR team in day-to-day operations and recruitment activities at Hayagreeva Skillspheree. Gain hands-on experience in recruitment coordination, candidate communication, documentation, and internal HR processes. Duration: 3–6 Months (Extendable based on performance).',
        responsibilities: [
            'Assist the HR team in sourcing candidates through job portals, social media, and campus networks.',
            'Help screen resumes and shortlist candidates for interviews.',
            'Coordinate interview schedules and communicate with candidates.',
            'Support candidate follow-ups, interview confirmations, and maintain clear professional communication with applicants.',
            'Maintain candidate databases and recruitment trackers.',
            'Assist in organizing employee and candidate records, and preparing onboarding documents.',
            'Support HR executives in day-to-day operational tasks including attendance tracking and basic HR data management.',
            'Assist in identifying potential talent sources such as colleges and professional networks.',
            'Support coordination activities related to talent engagement initiatives when required.'
        ],
        requirements: [
            'Students or recent graduates pursuing/holding a degree in Human Resources, Business Administration, Management, or related fields.',
            'Good communication and interpersonal skills.',
            'Basic organizational and administrative abilities.',
            'Willingness to learn and adapt with attention to detail.',
            'Professional attitude, reliability, and ability to handle tasks responsibly.',
            'Practical HR experience and internship certificate upon successful completion.',
            'Opportunity for full-time employment based on performance.'
        ]
    },
    {
        id: 'hr-executive-1',
        title: 'HR Executive',
        type: 'Full-Time',
        location: 'Bangalore (Hybrid)',
        department: 'Human Resources',
        description: 'We are looking for a proactive and organized HR Executive to strengthen and manage the people function at Hayagreeva Skillspheree. This role covers end-to-end recruitment, onboarding, employee engagement, HR operations, and talent outreach — critical to building a disciplined, high-performing team culture.',
        responsibilities: [
            'Identify hiring needs across departments and manage end-to-end recruitment including sourcing, screening, and conducting initial HR interviews.',
            'Manage employee onboarding, orientation, and documentation including contracts and HR records.',
            'Organize employee engagement initiatives and act as a bridge between employees and management.',
            'Maintain HR policies, attendance records, payroll coordination, and leave management.',
            'Support talent outreach through career events, campus interactions, and professional networking to strengthen the talent pipeline.',
            'Coordinate internship programs with colleges and educational institutions, including intern recruitment, onboarding, and performance tracking.',
            'Ensure compliance with company policies and HR procedures.'
        ],
        requirements: [
            'Bachelor\'s degree in Human Resources, Business Administration, Management, or a related field.',
            '0–3 years of experience in HR or recruitment (preferred); fresh graduates with strong organizational and communication skills may also apply.',
            'Strong communication, interpersonal, and documentation skills.',
            'High level of organization and attention to detail with the ability to handle confidential information professionally.',
            'Ability to manage multiple tasks simultaneously with a problem-solving mindset.',
            'Performance-based growth with opportunities to grow into Senior HR Manager, Talent Acquisition Lead, or People Operations Manager.'
        ]
    },
    {
        id: 'bde-1',
        title: 'Business Development Executive',
        type: 'Full-Time',
        location: 'Bangalore (Field Role)',
        department: 'Business Development',
        description: 'We are looking for a highly driven Business Development Executive to build institutional relationships and expand Hayagreeva Skillspheree\'s presence across schools and colleges. This is a field-intensive role requiring frequent travel, strong communication skills, and the ability to convert institutional meetings into long-term partnerships.',
        responsibilities: [
            'Identify and approach potential partner institutions including schools, colleges, and educational organizations; build relationships with principals, management teams, and placement officers.',
            'Generate qualified leads through field visits, networking, and referrals; convert institutional leads into confirmed partnerships and maintain a strong pipeline.',
            'Conduct structured presentations and meetings with decision-makers to demonstrate the value of company programs for students and institutions.',
            'Maintain long-term relationships with partner institutions and ensure smooth communication between institutions and internal teams.',
            'Explore new cities and institutions for partnership opportunities; collect market insights and competitor information for strategic planning.',
            'Maintain proper documentation of meetings, leads, and conversions; submit weekly activity reports and track performance against assigned targets.'
        ],
        requirements: [
            'Bachelor\'s degree in Business Administration, Marketing, Management, or a related field.',
            '0–3 years of experience in business development, sales, or institutional outreach (preferred); freshers with strong communication skills can apply.',
            'Strong communication, presentation, and negotiation skills with confidence in meeting senior institutional leaders.',
            'Self-driven, target-oriented mindset with the ability to work independently in field environments.',
            'Willingness to travel frequently within the city and occasionally intercity as required.',
            'High performers may grow into Senior Business Development Manager, Regional Partnership Manager, or Strategic Alliances Lead.'
        ]
    },
    {
        id: 'digital-marketer-1',
        title: 'Digital Marketer',
        type: 'Full-Time',
        location: 'Bangalore',
        department: 'Marketing',
        description: 'Join our marketing team to build and execute digital marketing campaigns. As a Digital Marketer, you will be responsible for driving targeted traffic, generating leads, and maximizing ROI across various digital channels.',
        responsibilities: [
            'Plan and execute SEO/SEM, email, social media, and display advertising campaigns.',
            'Measure and report performance of all digital marketing campaigns.',
            'Identify trends and insights to optimize spend and performance.',
            'Collaborate with the design team to create engaging content.'
        ],
        requirements: [
            'Proven working experience in digital marketing.',
            'Demonstrable experience leading and managing SEO/SEM, marketing database, email, social media and/or display advertising campaigns.',
            'Solid knowledge of website analytics tools (e.g., Google Analytics).',
            'Analytical mindset and critical thinking.'
        ]
    },
    {
        id: 'graphic-designer-1',
        title: 'Graphic Designer',
        type: 'Full-Time',
        location: 'Remote',
        department: 'Design',
        description: 'We are seeking a creative Graphic Designer to join our dynamic team. You will be responsible for creating visual concepts that inspire, inform, and captivate our audience across multiple platforms.',
        responsibilities: [
            'Conceptualize and design visual materials for digital and print media.',
            'Create engaging social media graphics, banners, and marketing collateral.',
            'Collaborate with the marketing team to ensure brand consistency.',
            'Retouch and manipulate images as needed.'
        ],
        requirements: [
            'Proven graphic designing experience with a strong portfolio.',
            'Familiarity with design software and technologies (e.g., Adobe Creative Suite, Figma).',
            'A keen eye for aesthetics and details.',
            'Excellent communication skills to present and explain designs.'
        ]
    },
    {
        id: 'developer-1',
        title: 'Developer',
        type: 'Full-Time',
        location: 'Bangalore (Hybrid)',
        department: 'Engineering',
        description: 'We are looking for a talented Developer to build and maintain high-quality web applications. You will work closely with our product and design teams to deliver exceptional user experiences.',
        responsibilities: [
            'Write clean, scalable, and well-documented code.',
            'Collaborate with cross-functional teams to define, design, and ship new features.',
            'Troubleshoot, test and maintain the core product software and databases.',
            'Continuously discover, evaluate, and implement new technologies.'
        ],
        requirements: [
            'Proven software development experience in React/Next.js and Node.js.',
            'Strong understanding of web core technologies (HTML, CSS, JavaScript/TypeScript).',
            'Experience with database management (SQL/NoSQL).',
            'Familiarity with version control (Git) and CI/CD pipelines.'
        ]
    }
];

export default function CareersPage() {
    const { toast } = useToast()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [resumeFile, setResumeFile] = useState<File | null>(null)

    // Job Board State
    const [activeFilter, setActiveFilter] = useState<'All' | 'Full-Time' | 'Trainers' | 'Internship'>('All')
    const [selectedJob, setSelectedJob] = useState<Job | null>(null)

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        location: '',
        degree: '',
        fieldOfStudy: '',
        linkedin: '',
        experience: '',
        role: '',
        portfolio: '',
        fitReason: '',
        salaryExpectation: ''
    })

    // Update form role when a job is selected
    useEffect(() => {
        if (selectedJob) {
            setFormData(prev => ({ ...prev, role: selectedJob.title }))
        }
    }, [selectedJob])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSelectChange = (name: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0]
            if (file.size > 10 * 1024 * 1024) { // 10MB limit
                toast({
                    variant: "destructive",
                    title: "File too large",
                    description: "Please upload a PDF smaller than 10MB.",
                })
                e.target.value = ''
                setResumeFile(null)
            } else if (file.type !== 'application/pdf') {
                toast({
                    variant: "destructive",
                    title: "Invalid file type",
                    description: "Please upload a PDF file.",
                })
                e.target.value = ''
                setResumeFile(null)
            } else {
                setResumeFile(file)
            }
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!resumeFile) {
            toast({
                variant: "destructive",
                title: "Resume missing",
                description: "Please upload your resume in PDF format.",
            })
            return
        }

        setIsSubmitting(true)

        try {
            const submitData = new FormData()

            // Append all text fields
            Object.entries(formData).forEach(([key, value]) => {
                submitData.append(key, value)
            })

            // Append the file
            submitData.append('resume', resumeFile)

            console.log('Starting career application submission to /api/contact', formData);
            const res = await fetch('/api/contact', {
                method: 'POST',
                body: submitData,
            })

            console.log('Response received from /api/contact:', res.status, res.statusText);

            let data;
            try {
                data = await res.json()
                console.log('Parsed response data:', data);
            } catch (jsonError) {
                console.error('Failed to parse response JSON:', jsonError);
                data = { error: 'Invalid server response' };
            }

            if (res.ok) {
                toast({
                    title: "Application Submitted",
                    description: "Thank you for your interest! We'll be in touch soon.",
                })
                // Reset form
                setFormData({
                    name: '', email: '', phone: '', location: '',
                    degree: '', fieldOfStudy: '', linkedin: '', experience: '',
                    role: selectedJob?.title || '', portfolio: '', fitReason: '', salaryExpectation: ''
                })
                setResumeFile(null)
                // Also reset the file input if possible
                const fileInput = document.getElementById('resume') as HTMLInputElement
                if (fileInput) fileInput.value = ''

                // Optionally return to job list after successful submission
                // setSelectedJob(null) 
            } else {
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: data.details || data.error || "Failed to submit application. Please try again.",
                })
            }
        } catch (error) {
            console.error('Career application submission error:', error);
            toast({
                variant: "destructive",
                title: "Error",
                description: error instanceof Error ? `Client Error: ${error.message}` : "An unexpected error occurred. Please try again.",
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    const filteredJobs = jobsList.filter(job =>
        activeFilter === 'All' ? true : job.type === activeFilter
    )

    // Form Component extracted for reuse flexibility
    const applicationFormContent = (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-left">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" name="name" required value={formData.name} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
                </div>
                <div className="space-y-2 text-left">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-left">
                    <Label htmlFor="phone">Contact Number *</Label>
                    <Input id="phone" name="phone" required value={formData.phone} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
                </div>
                <div className="space-y-2 text-left">
                    <Label htmlFor="location">Current Location *</Label>
                    <Input id="location" name="location" required value={formData.location} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-left">
                    <Label htmlFor="degree">Degree *</Label>
                    <Select onValueChange={(val) => handleSelectChange('degree', val)} required>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white focus:ring-[#8bc34a]/20 hover:bg-white/10 transition-colors">
                            <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#002855] border-white/10 text-white">
                            <SelectItem value="Current" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">Current</SelectItem>
                            <SelectItem value="Completed" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">Completed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2 text-left">
                    <Label htmlFor="fieldOfStudy">Field of Study *</Label>
                    <Input id="fieldOfStudy" name="fieldOfStudy" required value={formData.fieldOfStudy} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-left">
                    <Label htmlFor="role">Preferred Role *</Label>
                    <Select
                        onValueChange={(val) => handleSelectChange('role', val)}
                        value={formData.role}
                        required
                        disabled={!!selectedJob} // Disable if applying from a specific job listing
                    >
                        <SelectTrigger className={`bg-white/10 border-white/20 text-white transition-colors ${selectedJob ? 'opacity-70 cursor-not-allowed' : 'focus:ring-[#8bc34a]/20 hover:bg-white/10'}`}>
                            <SelectValue placeholder="Select Role" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#002855] border-white/10 text-white">
                            <SelectItem value="Growth & Outreach Associate — Intern" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">Growth & Outreach Associate — Intern</SelectItem>
                            <SelectItem value="Market Intelligence & Research Associate — Intern" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">Market Intelligence & Research Associate — Intern</SelectItem>
                            <SelectItem value="HR Intern" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">HR Intern</SelectItem>
                            <SelectItem value="HR Executive" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">HR Executive</SelectItem>
                            <SelectItem value="Business Development Executive" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">Business Development Executive</SelectItem>
                            <SelectItem value="Digital Marketer" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">Digital Marketer</SelectItem>
                            <SelectItem value="Graphic Designer" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">Graphic Designer</SelectItem>
                            <SelectItem value="Developer" className="focus:bg-[#8bc34a]/20 focus:text-white cursor-pointer hover:bg-white/10">Developer</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2 text-left">
                    <Label htmlFor="salaryExpectation">Salary Expectation *</Label>
                    <Input id="salaryExpectation" name="salaryExpectation" required value={formData.salaryExpectation} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
                </div>
            </div>

            <div className="space-y-2 text-left">
                <Label htmlFor="linkedin">LinkedIn Profile Link</Label>
                <Input id="linkedin" name="linkedin" type="url" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/..." className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
            </div>

            <div className="space-y-2 text-left">
                <Label htmlFor="portfolio">Portfolio Link</Label>
                <Input id="portfolio" name="portfolio" type="url" value={formData.portfolio} onChange={handleChange} placeholder="https://..." className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
            </div>

            <div className="space-y-2 text-left">
                <Label htmlFor="experience">Previous Internship/Work Experience *</Label>
                <Textarea id="experience" name="experience" required value={formData.experience} onChange={handleChange} placeholder="Briefly describe..." className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-20 resize-none focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
            </div>

            <div className="space-y-2 text-left">
                <Label htmlFor="fitReason">Why do you see yourself fitting this role? *</Label>
                <Textarea id="fitReason" name="fitReason" required value={formData.fitReason} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-24 resize-none focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300" />
            </div>

            <div className="space-y-2 text-left">
                <Label htmlFor="resume">Resume Upload (PDF only, Max 10MB) *</Label>
                <Input id="resume" name="resume" type="file" accept="application/pdf" required onChange={handleFileChange} className="bg-white/10 border-white/20 text-white cursor-pointer file:text-white file:bg-white/10 file:border-0 file:rounded-md file:mr-4 file:px-4 file:py-1.5 hover:file:bg-white/20 focus:border-[#8bc34a] focus:ring-[#8bc34a]/20 transition-all duration-300 file:transition-colors" />
            </div>

            <Button
                type="submit"
                className="w-full bg-[#8bc34a] hover:bg-[#7cb342] text-white font-bold h-12 text-lg shadow-lg shadow-[#8bc34a]/20 transition-all duration-300 hover:scale-[1.02]"
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Submitting Application...
                    </>
                ) : (
                    <>
                        <Send className="mr-2 h-5 w-5" />
                        Submit Application
                    </>
                )}
            </Button>
        </form>
    )

    return (
        <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-[#003676] via-[#004b9e] to-[#002855] text-white">
            <div className="max-w-7xl mx-auto px-6">

                <AnimatePresence mode="wait">
                    {!selectedJob ? (
                        /* JOB BOARD VIEW */
                        <motion.div
                            key="job-board"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="text-center mb-16">
                                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                                    Join Our Team
                                </h1>
                                <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                                    Help us shape the future of education and career alignment. We are always looking for passionate individuals to join Hayagreeva Skillspheree.
                                </p>

                                {/* Filters */}
                                <div className="flex flex-wrap justify-center gap-3">
                                    {(['All', 'Full-Time', 'Trainers', 'Internship'] as const).map((filter) => (
                                        <button
                                            key={filter}
                                            onClick={() => setActiveFilter(filter)}
                                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter
                                                ? 'bg-[#8bc34a] text-white shadow-lg shadow-[#8bc34a]/30 scale-105'
                                                : 'bg-white/10 text-blue-100 hover:bg-white/20'
                                                }`}
                                        >
                                            {filter}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Job Listings Grid */}
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredJobs.map((job, index) => (
                                    <motion.div
                                        key={job.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        onClick={() => setSelectedJob(job)}
                                        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 cursor-pointer hover:bg-white/10 transition-all duration-300 group hover:border-[#8bc34a]/50 flex flex-col h-full"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="bg-[#002855]/50 p-3 rounded-2xl text-[#8bc34a] group-hover:scale-110 transition-transform duration-300">
                                                <Briefcase className="w-6 h-6" />
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {job.duration && (
                                                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#8bc34a]/15 text-[#8bc34a] border border-[#8bc34a]/30">
                                                        {job.duration}
                                                    </span>
                                                )}
                                                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-blue-100 border border-white/5">
                                                    {job.type}
                                                </span>
                                            </div>
                                        </div>
                                        <h3 className="text-2xl font-bold mb-2 group-hover:text-[#8bc34a] transition-colors">{job.title}</h3>
                                        <div className="flex items-center gap-2 text-sm text-blue-200 mb-3">
                                            <MapPin className="w-4 h-4 flex-shrink-0" /> {job.location}
                                        </div>

                                        {job.mission && (
                                            <div className="text-xs font-medium text-[#8bc34a] bg-[#8bc34a]/10 border border-[#8bc34a]/20 rounded-xl px-3 py-2 mb-3">
                                                <span className="font-semibold text-white/90">The mission: </span>
                                                {job.mission}
                                            </div>
                                        )}

                                        <p className="text-blue-100 text-sm line-clamp-3 mb-4 flex-grow leading-relaxed">
                                            {job.description}
                                        </p>

                                        {job.tags && job.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 mb-4">
                                                {job.tags.map(tag => (
                                                    <span key={tag} className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/5 text-blue-200 border border-white/10">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        <div className="flex items-center text-[#8bc34a] text-sm font-semibold group-hover:translate-x-2 transition-transform duration-300 mt-auto pt-2">
                                            View Details & Apply <ChevronRight className="w-4 h-4 ml-1" />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Direct Contact fallback */}
                            <div className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-8 p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl max-w-4xl mx-auto">
                                <div className="bg-[#8bc34a]/20 p-4 rounded-full text-[#8bc34a]">
                                    <Mail className="w-8 h-8" />
                                </div>
                                <div className="text-center sm:text-left">
                                    <h3 className="text-xl font-bold mb-2">Can't find the perfect role?</h3>
                                    <p className="text-blue-100 mb-4 sm:mb-0">
                                        We are always open to connecting with talented people. Send your resume directly to:
                                    </p>
                                </div>
                                <a href="mailto: founder@hayagreevaskillspheree.com" className="sm:ml-auto px-6 py-3 bg-white/10 hover:bg-white/20 font-semibold rounded-xl transition-colors border border-white/10 text-white whitespace-nowrap">
                                    Email Us
                                </a>
                            </div>
                        </motion.div>
                    ) : (
                        /* SPLIT VIEW: JOB DETAILS & APPLICATION FORM */
                        <motion.div
                            key="job-application"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="max-w-7xl mx-auto"
                        >
                            <button
                                onClick={() => setSelectedJob(null)}
                                className="flex items-center text-blue-200 hover:text-white font-medium mb-8 group transition-colors px-4 py-2 rounded-lg hover:bg-white/5 -ml-4"
                            >
                                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                                Back to all roles
                            </button>

                            <div className="grid lg:grid-cols-5 gap-10 items-start">
                                {/* Left Side: Job Details */}
                                <div className="lg:col-span-2 space-y-6 sticky top-32">
                                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl">
                                        <div className="mb-8 border-b border-white/10 pb-8">
                                            <div className="flex flex-wrap items-center gap-2 mb-4">
                                                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#8bc34a]/20 text-[#8bc34a]">
                                                    {selectedJob.department}
                                                </span>
                                                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-blue-100">
                                                    {selectedJob.type}
                                                </span>
                                                {selectedJob.duration && (
                                                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#8bc34a]/15 text-[#8bc34a] border border-[#8bc34a]/30">
                                                        {selectedJob.duration}
                                                    </span>
                                                )}
                                            </div>
                                            <h2 className="text-3xl font-bold mb-4">{selectedJob.title}</h2>

                                            {selectedJob.mission && (
                                                <div className="mb-4 p-3.5 rounded-2xl bg-[#8bc34a]/10 border border-[#8bc34a]/20 text-sm text-blue-100 leading-relaxed">
                                                    <span className="font-bold text-[#8bc34a] block text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                                        <Sparkles className="w-3.5 h-3.5" /> The Mission
                                                    </span>
                                                    {selectedJob.mission}
                                                </div>
                                            )}

                                            {selectedJob.tags && selectedJob.tags.length > 0 && (
                                                <div className="flex flex-wrap gap-1.5 mb-4">
                                                    {selectedJob.tags.map(tag => (
                                                        <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/10 text-blue-200 border border-white/10">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="flex flex-col gap-2.5 text-sm text-blue-200">
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="w-4 h-4 flex-shrink-0" /> {selectedJob.location}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="w-4 h-4 flex-shrink-0" /> {selectedJob.duration ? `Duration: ${selectedJob.duration} • Actively Hiring` : 'Actively Hiring'}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-8">
                                            <div>
                                                <h3 className="text-xl font-semibold mb-3 text-white">About the Role</h3>
                                                <p className="text-blue-100 leading-relaxed text-sm">
                                                    {selectedJob.description}
                                                </p>
                                            </div>

                                            <div>
                                                <h3 className="text-xl font-semibold mb-3 text-white">What You&apos;ll Do</h3>
                                                <ul className="space-y-3">
                                                    {selectedJob.responsibilities.map((req, i) => (
                                                        <li key={i} className="flex items-start text-sm text-blue-100 leading-relaxed">
                                                            <div className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8bc34a] flex-shrink-0" />
                                                            {req}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div>
                                                <h3 className="text-xl font-semibold mb-3 text-white">Who Should Apply</h3>
                                                <ul className="space-y-3">
                                                    {selectedJob.requirements.map((req, i) => (
                                                        <li key={i} className="flex items-start text-sm text-blue-100 leading-relaxed">
                                                            <div className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8bc34a] flex-shrink-0" />
                                                            {req}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {selectedJob.benefits && selectedJob.benefits.length > 0 && (
                                                <div>
                                                    <h3 className="text-xl font-semibold mb-3 text-white flex items-center gap-2">
                                                        <Award className="w-5 h-5 text-[#8bc34a]" /> What You&apos;ll Walk Away With
                                                    </h3>
                                                    <ul className="space-y-3">
                                                        {selectedJob.benefits.map((benefit, i) => (
                                                            <li key={i} className="flex items-start text-sm text-blue-100 leading-relaxed">
                                                                <div className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8bc34a] flex-shrink-0" />
                                                                {benefit}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Right Side: Application Form */}
                                <div className="lg:col-span-3 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl text-white shadow-xl h-fit">
                                    <div className="mb-8">
                                        <h2 className="text-2xl font-bold mb-2">Apply for this position</h2>
                                        <p className="text-sm text-blue-200">Fill out the form below to submit your application for <strong className="text-white">{selectedJob.title}</strong>. * Indicates required field.</p>
                                    </div>

                                    {applicationFormContent}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
