
import ContactFormSection from "@/components/contact/ContactFormSection";
import ContactOptionsSection from "@/components/contact/ContactOptionsSection";
import HeroSection from "@/components/sections/HeroSection";
import type { Metadata } from "next";
import {
    contactUsOrganizationSchema,
    contactUsWebsiteSchema,
    contactUsProfessionalServiceSchema,
    contactUsContactPageSchema,
    contactUsBreadcrumbSchema
} from "@/lib/schemas";

export const metadata: Metadata = {
    alternates: {
        canonical: "https://www.thecollingwoodpress.com/contact-us/",
    },
    title: "Contact Us | The Collingwood Press",
    description:
        "Let's talk about your book. Contact The Collingwood Press for publishing inquiries, audiobook quotes, and manuscript submissions.",
};

// const contactPageSchema = {
//     "@context": "https://schema.org",
//     "@graph": [
//         {
//             "@type": "ContactPage",
//             "@id": "https://www.thecollingwoodpress.com/contact-us/#webpage",
//             "url": "https://www.thecollingwoodpress.com/contact-us/",
//             "name": "Contact Us | The Collingwood Press",
//             "description": "Contact The Collingwood Press for general publishing inquiries, manuscript submissions, and audiobook quotes. Connect with the publishing team directly by phone, email, or the website contact form. The team responds to inquiries within one business day.",
//             "isPartOf": {
//                 "@type": "WebSite",
//                 "@id": "https://www.thecollingwoodpress.com/#website"
//             },
//             "about": {
//                 "@type": "LocalBusiness",
//                 "@id": "https://www.thecollingwoodpress.com/#organization"
//             },
//             "mainEntity": {
//                 "@id": "https://www.thecollingwoodpress.com/contact-us/#contactpoint"
//             },
//             "mentions": {
//                 "@id": "https://www.thecollingwoodpress.com/contact-us/#office-address"
//             },
//             "breadcrumb": {
//                 "@id": "https://www.thecollingwoodpress.com/contact-us/#breadcrumb"
//             },
//             "inLanguage": "en-US"
//         },
//         {
//             "@type": "ContactPoint",
//             "@id": "https://www.thecollingwoodpress.com/contact-us/#contactpoint",
//             "telephone": "+19362233644",
//             "email": "contact@thecollingwoodpress.com",
//             "contactType": "customer service",
//             "areaServed": {
//                 "@type": "Country",
//                 "name": "United States"
//             },
//             "availableLanguage": "English",
//             "description": "Contact The Collingwood Press for general inquiries, manuscript inquiries, and audiobook quotes."
//         },
//         {
//             "@type": "PostalAddress",
//             "@id": "https://www.thecollingwoodpress.com/contact-us/#office-address",
//             "streetAddress": "6777 Camp Bowie Blvd",
//             "addressLocality": "Fort Worth",
//             "addressRegion": "TX",
//             "postalCode": "76116",
//             "addressCountry": "US"
//         },
//         {
//             "@type": "BreadcrumbList",
//             "@id": "https://www.thecollingwoodpress.com/contact-us/#breadcrumb",
//             "itemListElement": [
//                 {
//                     "@type": "ListItem",
//                     "position": 1,
//                     "name": "Home",
//                     "item": "https://www.thecollingwoodpress.com/"
//                 },
//                 {
//                     "@type": "ListItem",
//                     "position": 2,
//                     "name": "Contact Us",
//                     "item": "https://www.thecollingwoodpress.com/contact-us/"
//                 }
//             ]
//         }
//     ]
// };

export default function ContactUsPage() {
    return (
        <>
            <main className="bg-white text-ink">
                <HeroSection
                    className="about-hero-gradient relative overflow-hidden paper-grain pt-14 pb-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-white/10 text-white"
                    eyebrow="Contact Our Publishing Team"
                    title="Let's Talk About"
                    highlightText="Your Book."
                    description={
                        <p>
                            We respond to every inquiry within 1 business day.
                            Share your vision, questions, or manuscript our
                            team is ready to help.
                        </p>
                    }
                    buttons={[]}
                    guarantees={[]}
                />
                <ContactOptionsSection />
                <ContactFormSection />
            </main>

            <script
                id="contactus-organization-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(contactUsOrganizationSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="contactus-website-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(contactUsWebsiteSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="contactus-professional-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(contactUsProfessionalServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="contactus-contactpage-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(contactUsContactPageSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="contactus-breadcrumb-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(contactUsBreadcrumbSchema).replace(/</g, "\\u003c"),
                }}
            />
        </>
    );
}
