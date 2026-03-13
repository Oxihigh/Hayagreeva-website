'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Mail, Send, Loader2, Handshake, Building2 } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function PartnerPage() {
    const { toast } = useToast()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        organizationName: '',
        partnershipType: '',
        contactName: '',
        email: '',
        phone: '',
        website: '',
        location: '',
        interestDescription: '',
        goals: '',
        preferredContact: ''
    })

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            console.log('Starting partnership inquiry submission to /api/partner', formData);
            const res = await fetch('/api/partner', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            console.log('Response received from /api/partner:', res.status, res.statusText);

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
                    title: "Inquiry Submitted",
                    description: "Thank you for your interest in partnering with us. We'll be in touch soon.",
                })
                // Reset form
                setFormData({
                    organizationName: '',
                    partnershipType: '',
                    contactName: '',
                    email: '',
                    phone: '',
                    website: '',
                    location: '',
                    interestDescription: '',
                    goals: '',
                    preferredContact: ''
                })
            } else {
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: data.details || data.error || "Failed to submit inquiry. Please try again.",
                })
            }
        } catch (error) {
            console.error('Click event / form submission error:', error);
            toast({
                variant: "destructive",
                title: "Error",
                description: error instanceof Error ? `Client Error: ${error.message}` : "An unexpected error occurred. Please try again.",
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-[#003676] via-[#004b9e] to-[#002855] text-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Partner With Us
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-blue-100 max-w-2xl mx-auto"
                    >
                        Join forces with Hayagreeva Skillspheree to bridge the gap between academic knowledge and industry readiness.
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl"
                    >
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/20 p-4 rounded-2xl text-primary mt-1">
                                    <Building2 className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">Hayagreeva Skillspheree</h3>
                                    <p className="text-blue-100 leading-relaxed text-sm">
                                        A brand of Bareddy's Private Limited, we are a pioneering career alignment and life readiness organization. We are dedicated to guiding students and young professionals toward informed, purposeful career choices. Rooted in clarity, discipline, and long-term alignment, we help individuals unlock their potential through structured, mentor-led experiences in education and professional growth.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/20 p-4 rounded-2xl text-primary mt-1">
                                    <Handshake className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">Why Partner?</h3>
                                    <p className="text-blue-100 leading-relaxed text-sm">
                                        By partnering with colleges and businesses, we expand opportunities for holistic development, bridging academic knowledge and industry readiness. Form a lasting relationship to empower the next generation.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/20 p-4 rounded-2xl text-primary mt-1">
                                    <Mail className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">Email Us Directly</h3>
                                    <p className="text-blue-100 leading-relaxed text-sm">
                                        founder@hayagreevaskillspheree.com<br />

                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl text-white shadow-xl"
                    >
                        <h2 className="text-2xl font-bold mb-2">Partnership Inquiry</h2>
                        <p className="text-sm text-blue-200 mb-6">* Indicates required field.</p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2 text-left">
                                <Label htmlFor="organizationName">Name of the Organization (Business or College) *</Label>
                                <Input id="organizationName" name="organizationName" required value={formData.organizationName} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="partnershipType">Type of Partnership Inquiry *</Label>
                                    <Select onValueChange={(val) => handleSelectChange('partnershipType', val)} required>
                                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                                            <SelectValue placeholder="Select Type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="College Partnership">College Partnership</SelectItem>
                                            <SelectItem value="Business Partnership">Business Partnership</SelectItem>
                                            <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="contactName">Contact Person's Name *</Label>
                                    <Input id="contactName" name="contactName" required value={formData.contactName} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="email">Email Address *</Label>
                                    <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50" />
                                </div>
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="phone">Phone Number *</Label>
                                    <Input id="phone" name="phone" required value={formData.phone} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="website">Organization/College Website *</Label>
                                    <Input id="website" name="website" required value={formData.website} onChange={handleChange} placeholder="https://..." className="bg-white/10 border-white/20 text-white placeholder:text-white/50" />
                                </div>
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="location">Location (City, State, Country) *</Label>
                                    <Input id="location" name="location" required value={formData.location} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50" />
                                </div>
                            </div>

                            <div className="space-y-2 text-left">
                                <Label htmlFor="interestDescription">Brief Description of the Partnership Interest *</Label>
                                <Textarea id="interestDescription" name="interestDescription" required value={formData.interestDescription} onChange={handleChange} placeholder="How would you like to partner with us?" className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-24 resize-none" />
                            </div>

                            <div className="space-y-2 text-left">
                                <Label htmlFor="goals">Any Specific Goals or Expectations</Label>
                                <Textarea id="goals" name="goals" value={formData.goals} onChange={handleChange} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-24 resize-none" />
                            </div>

                            <div className="space-y-3 text-left">
                                <Label>Preferred Contact Method *</Label>
                                <RadioGroup
                                    onValueChange={(val) => handleSelectChange('preferredContact', val)}
                                    className="flex flex-col space-y-1"
                                    required
                                >
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="Email" id="r1" className="border-white/50 text-primary" />
                                        <Label htmlFor="r1" className="font-normal cursor-pointer">Email</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="Phone" id="r2" className="border-white/50 text-primary" />
                                        <Label htmlFor="r2" className="font-normal cursor-pointer">Phone</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="Both" id="r3" className="border-white/50 text-primary" />
                                        <Label htmlFor="r3" className="font-normal cursor-pointer">Both</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-[#8bc34a] hover:bg-[#7cb342] text-white font-bold h-12 text-lg mt-4"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Sending Inquiry...
                                    </>
                                ) : (
                                    <>
                                        <Send className="mr-2 h-5 w-5" />
                                        Submit Inquiry
                                    </>
                                )}
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
