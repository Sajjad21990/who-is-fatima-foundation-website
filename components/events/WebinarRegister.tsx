'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { WebinarEvent } from '@/lib/types';
import { Calendar, Clock, User, Mail, Phone, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ImageWithFallback } from '@/components/figma/ImageWithFallback';

interface WebinarRegisterProps {
    event: WebinarEvent;
}

export function WebinarRegister({ event }: WebinarRegisterProps) {
    const [details, setDetails] = useState({ name: '', email: '', phone: '' });
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = `Webinar registration inquiry: ${event.title}`;
        const body = `Hello Who is Fatima Foundation team,\n\nI would like to attend "${event.title}". Please share availability and registration details.\n\nName: ${details.name.trim()}\nEmail: ${details.email.trim()}${details.phone.trim() ? `\nPhone: ${details.phone.trim()}` : ''}\n\nThank you.`;
        window.location.href = `mailto:admin@whoisfatima.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 items-start">
            {/* Event Info */}
            <div className="space-y-6">
                <div className="aspect-video rounded-2xl overflow-hidden shadow-sm">
                    <ImageWithFallback
                        src={event.thumbnailUrl}
                        alt={event.title}
                        sizes="(max-width: 767px) 100vw, 50vw"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-brand-navy mb-3">{event.title}</h1>
                    <p className="text-gray-600 mb-6">{event.description}</p>

                    <div className="space-y-3">
                        {event.content.speaker && (
                            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl text-blue-900">
                                <User className="w-5 h-5" />
                                <span className="font-medium">Speaker: {event.content.speaker}</span>
                            </div>
                        )}
                        {event.startDate && (
                            <div className="flex items-center gap-3 text-gray-600">
                                <Calendar className="w-5 h-5" />
                                <span>{new Date(event.startDate).toLocaleString()}</span>
                            </div>
                        )}
                        {event.content.duration && (
                            <div className="flex items-center gap-3 text-gray-600">
                                <Clock className="w-5 h-5" />
                                <span>{event.content.duration}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Registration Form */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-brand-navy mb-6">Ask About Registration</h2>
                <p className="text-sm text-gray-600 mb-6">The foundation team arranges webinar registration and confirms your place. Fill in your details to prepare an email inquiry.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <div className="relative">
                            <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <Input
                                id="name"
                                className="pl-10"
                                placeholder="John Doe"
                                value={details.name}
                                onChange={e => setDetails({ ...details, name: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <Input
                                id="email"
                                type="email"
                                className="pl-10"
                                placeholder="john@example.com"
                                value={details.email}
                                onChange={e => setDetails({ ...details, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone (Optional)</Label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <Input
                                id="phone"
                                type="tel"
                                className="pl-10"
                                placeholder="+91 98765 43210"
                                value={details.phone}
                                onChange={e => setDetails({ ...details, phone: e.target.value })}
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className="w-full bg-brand-red hover:bg-brand-red/90 text-white mt-4 h-12 text-lg"
                    >
                        Prepare Email Inquiry
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>

                    <p className="text-xs text-center text-gray-400 mt-4">
                        This opens your email app. Send the email to request registration; your place is confirmed by the foundation team.
                    </p>
                    <p className="text-sm text-center text-gray-600">Prefer another way? <Link href="/contact" className="text-brand-red underline underline-offset-4">Contact the foundation</Link>.</p>
                </form>
            </div>
        </div>
    );
}
