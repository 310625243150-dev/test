import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import doctor4 from "@/assets/doctor-4.jpg";
import heroDental from "@/assets/hero-dental.jpg";
import reception from "@/assets/gallery-dental-reception.jpg";
import room from "@/assets/gallery-dental-room.jpg";
import sterile from "@/assets/gallery-dental-sterile.jpg";
import logoImageFile from "@/assets/logo.png";

/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH FOR THE WHOLE WEBSITE
 * ============================================================================
 * Everything clinic-specific lives in this file. To reuse this website for a
 * different clinic, edit the values below — no page or component should ever
 * contain hardcoded clinic details.
 *
 * Values marked with `EDITABLE PLACEHOLDER` are not verified real data for
 * Shree Tooth Care Zone. Replace them with information supplied by the clinic
 * before going live.
 * ============================================================================
 */

/** Demo mode: shows a subtle "demo website" notice for unverified content. */
export const demoMode = true;

export const clinic = {
  name: "Shree Tooth Care Zone",
  /** Short name used in the compact logo lockup. */
  shortName: "Shree Tooth Care",
  /** Small line under the logo. */
  logoSubtitle: "Dental Clinic",
  tagline: "Dental Clinic",
  description:
    "A neighbourhood dental clinic in Chennai offering routine checkups, cleaning, fillings, root canal treatment and family dental care in a calm, modern space.",

  /** Lucide icon name used as the logo mark (see src/components/site/icons.ts). */
  logoIcon: "Smile" as const,
  /** Official clinic logo image mark. */
  logoImage: logoImageFile as string,

  address: {
    /** EDITABLE PLACEHOLDER — replace with the clinic's exact street address. */
    line1: "Shree Tooth Care Zone",
    locality: "Chennai",
    region: "Tamil Nadu",
    postalCode: "",
    country: "India",
  },
  /** Convenience one-liner used across the site. */
  get addressFull() {
    return [this.address.line1, this.address.locality, this.address.region, this.address.postalCode]
      .filter(Boolean)
      .join(", ");
  },

  /** EDITABLE PLACEHOLDER — replace with the clinic's real phone number. */
  phone: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  /** EDITABLE PLACEHOLDER — international format, digits only, no "+". */
  whatsappNumber: "919000000000",
  whatsappMessage: "Hello Shree Tooth Care Zone, I would like to ask about a dental appointment.",
  /** EDITABLE PLACEHOLDER — replace with the clinic's real email address. */
  email: "hello@shreetoothcarezone.com",

  /** EDITABLE PLACEHOLDER — confirm the clinic's real opening hours. */
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 8:00 PM" },
    { days: "Sunday", time: "9:00 AM – 1:00 PM" },
  ],
  /** Machine-readable hours for local SEO (schema.org format). */
  openingHoursSpec: ["Mo-Sa 09:00-20:00", "Su 09:00-13:00"],

  maps: {
    latitude: 13.0393669,
    longitude: 80.2086881,
    googleMapsUrl: "https://maps.app.goo.gl/QNLeSVVxSyhrKC8b6",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=13.0393669,80.2086881",
    /** How close the embedded map zooms in (higher = closer). */
    zoom: 16,
    parkingNote: "Easy to reach by road, with on-street parking close to the clinic.",
  },

  /** EDITABLE PLACEHOLDER — replace "#" with the clinic's real profiles. */
  socials: [
    { platform: "Facebook", url: "#" },
    { platform: "Instagram", url: "#" },
  ],
};

export type WhatsAppLink = string;
/** Builds a wa.me link with a URL-encoded, pre-filled message. */
export const whatsappHref = (message = clinic.whatsappMessage): WhatsAppLink =>
  `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const heroImage = {
  src: heroDental,
  alt: `Dentist welcoming a patient at ${clinic.name}`,
  width: 1200,
  height: 1408,
};

export const clinicPhotos = [
  { src: reception, alt: "Clinic reception and waiting area", width: 1200, height: 800 },
  { src: room, alt: "Dental treatment room with chair and equipment", width: 1200, height: 800 },
  { src: sterile, alt: "Sterilised dental instruments on a clean tray", width: 1200, height: 800 },
];

/** Neutral, non-numeric trust points shown under the hero CTAs. */
export const trustPoints = [
  { icon: "Stethoscope", label: "Experienced Dental Care" },
  { icon: "Building2", label: "Modern Facilities" },
  { icon: "HeartHandshake", label: "Patient-Focused Treatment" },
  { icon: "CalendarCheck", label: "Convenient Appointments" },
];

export const highlights = [
  {
    icon: "Smile",
    title: "Experienced Dental Care",
    text: "Routine and restorative dental treatment for adults and children.",
  },
  {
    icon: "Clock",
    title: "Convenient Appointments",
    text: "Request a slot online or on WhatsApp and pick a time that suits your day.",
  },
  {
    icon: "ShieldCheck",
    title: "Clean, Sterile Setup",
    text: "Instruments are sterilised and treatment areas prepared before every patient.",
  },
  {
    icon: "MonitorSmartphone",
    title: "Clear Treatment Plans",
    text: "You know what the plan involves and what it costs before treatment starts.",
  },
];

/**
 * Optional headline figures. Keep these factual — leave the array empty to
 * hide the section. Do not add patient counts, ratings or years of experience
 * unless the clinic supplies them as real data.
 */
export const stats: { value: string; label: string }[] = [
  { value: "7", label: "Days a week" },
  { value: "12", label: "Dental services" },
  { value: "1", label: "Convenient location" },
  { value: "0", label: "Cost for your first enquiry" },
];

export const services = [
  {
    slug: "general-dental-consultation",
    icon: "Stethoscope",
    title: "General Dental Consultation",
    description:
      "An unhurried assessment of your teeth and gums, with a clear explanation of your options.",
  },
  {
    slug: "teeth-cleaning",
    icon: "Sparkles",
    title: "Teeth Cleaning",
    description: "Professional scaling and polishing to remove plaque, tartar and surface stains.",
  },
  {
    slug: "dental-checkup",
    icon: "ClipboardCheck",
    title: "Dental Checkup",
    description: "Routine examination of teeth, gums and bite to catch problems early.",
  },
  {
    slug: "teeth-whitening",
    icon: "Sun",
    title: "Teeth Whitening",
    description: "In-clinic whitening carried out after an assessment of your dental health.",
  },
  {
    slug: "dental-fillings",
    icon: "Layers",
    title: "Dental Fillings",
    description: "Tooth-coloured fillings to restore decayed or chipped teeth.",
  },
  {
    slug: "root-canal-treatment",
    icon: "Activity",
    title: "Root Canal Treatment",
    description: "Treatment for infected or badly damaged teeth, carried out under anaesthetic.",
  },
  {
    slug: "tooth-extraction",
    icon: "Scissors",
    title: "Tooth Extraction",
    description: "Simple and surgical extractions, including wisdom tooth assessment.",
  },
  {
    slug: "dental-crowns",
    icon: "Crown",
    title: "Dental Crowns",
    description: "Custom crowns to protect and restore the shape of a weakened tooth.",
  },
  {
    slug: "bridges",
    icon: "Blocks",
    title: "Bridges",
    description: "Fixed bridges to replace one or more missing teeth and restore chewing.",
  },
  {
    slug: "dentures",
    icon: "Grid2x2",
    title: "Dentures",
    description: "Partial and complete dentures fitted and adjusted for everyday comfort.",
  },
  {
    slug: "pediatric-dentistry",
    icon: "Baby",
    title: "Pediatric Dentistry",
    description: "Gentle dental care for children, from first checkups to fillings and advice.",
  },
  {
    slug: "gum-care",
    icon: "Leaf",
    title: "Gum Care",
    description: "Treatment and ongoing care for bleeding, swollen or receding gums.",
  },
];

/**
 * EDITABLE PLACEHOLDER — doctor details below are illustrative examples so the
 * layout can be reviewed. Replace every field with the clinic's real team
 * before publishing. Do not publish qualifications or experience that have not
 * been confirmed by the clinic.
 */
export const doctors = [
  {
    id: "dentist-1",
    name: "Dr. [Dentist Name]",
    photo: doctor1,
    qualification: "BDS — qualification to be confirmed",
    specialization: "General & Restorative Dentistry",
    experience: "Experience to be confirmed",
    days: "Mon – Sat",
    languages: "English, Tamil",
  },
  {
    id: "dentist-2",
    name: "Dr. [Dentist Name]",
    photo: doctor2,
    qualification: "BDS — qualification to be confirmed",
    specialization: "Root Canal & Endodontics",
    experience: "Experience to be confirmed",
    days: "Mon, Wed, Fri",
    languages: "English, Tamil, Hindi",
  },
  {
    id: "dentist-3",
    name: "Dr. [Dentist Name]",
    photo: doctor3,
    qualification: "BDS — qualification to be confirmed",
    specialization: "Pediatric Dentistry",
    experience: "Experience to be confirmed",
    days: "Tue, Thu, Sat",
    languages: "English, Tamil",
  },
  {
    id: "dentist-4",
    name: "Dr. [Dentist Name]",
    photo: doctor4,
    qualification: "BDS — qualification to be confirmed",
    specialization: "Crowns, Bridges & Dentures",
    experience: "Experience to be confirmed",
    days: "Mon, Thu, Sat",
    languages: "English, Tamil, Telugu",
  },
];

/** Sample testimonials for demo purposes. Replace with real, consented reviews. */
export const testimonials = [
  {
    quote:
      "The dentist explained exactly what was happening with my tooth and what the treatment involved before starting.",
    name: "Sample Patient",
    detail: "Placeholder feedback",
  },
  {
    quote:
      "Appointments run on time and the clinic is spotless. Booking over WhatsApp was very easy.",
    name: "Sample Patient",
    detail: "Placeholder feedback",
  },
  {
    quote: "My daughter was nervous about her filling and the team were patient and gentle with her.",
    name: "Sample Patient",
    detail: "Placeholder feedback",
  },
];

/** Appointment form behaviour and options. */
export const appointmentSettings = {
  leadTimeNote: "Requests are reviewed during clinic hours and confirmed by phone or WhatsApp.",
  allowNoDoctorPreference: true,
  /** Latest date offset (in days) selectable in the date picker. */
  maxDaysAhead: 60,
  /** Selectable appointment slots — edit freely. */
  appointmentTimes: [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
    "07:00 PM",
  ],
  privacyNote: "Please do not include sensitive medical information in this form.",
  confirmation: {
    title: "Appointment Request Received",
    body: "Thank you. Your appointment request has been submitted successfully. Our clinic team will contact you shortly to confirm your appointment.",
  },
  errorMessage:
    "Something went wrong while submitting your request. Please try again or contact the clinic directly.",
};

export const faqs = [
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome during opening hours, but requesting a slot online or on WhatsApp helps us reserve time for you and keep waiting to a minimum.",
  },
  {
    q: "How do I book an appointment?",
    a: "Use the appointment form on this website, message the clinic on WhatsApp, or call during opening hours. Every request is confirmed by the clinic before it is final.",
  },
  {
    q: "What are your opening hours?",
    a: "Monday to Saturday, 9:00 AM to 8:00 PM, and Sunday from 9:00 AM to 1:00 PM. Please confirm timings with the clinic before travelling.",
  },
  {
    q: "Do you treat children?",
    a: "Yes. We provide dental care for children, including checkups, cleaning, fillings and advice on brushing and diet.",
  },
  {
    q: "What should I do about dental pain outside opening hours?",
    a: "Call the clinic when it opens. If the pain is severe or accompanied by swelling or fever, please contact your nearest emergency dental or hospital service.",
  },
];
