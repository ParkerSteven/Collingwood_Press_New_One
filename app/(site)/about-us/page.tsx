import { AboutStats, aiPolicyData, partners } from "@/lib/data";
import {
    ShieldCheck,
    Award,
    BookOpen,
    MessageCircle
} from "lucide-react";
import HeroSection from "@/components/sections/HeroSection";
import StatBar from "@/components/sections/StatBar";
import MarketingServices from "@/components/sections/MarketingServices";
import HeritageEthosSection from "@/components/about/HeritageEthosSection";
import CoreValuesSection from "@/components/about/CoreValueSection";
import PartnersAffiliationsSection from "@/components/about/PartnersAffiliationsSection";
import AiResourcesSection from "@/components/about/AiResourcesSection";
import {
    aboutUsOrganizationSchema,
    aboutUsWebsiteSchema,
    aboutUsProfessionalServiceSchema,
    aboutUsAboutPageSchema,
    aboutUsBreadcrumbSchema
} from "@/lib/schemas";


export const metadata = {
    title: "About Us | Book Publishing Company | The Collingwood Press",

    description:
        "Learn about The Collingwood Press, an independent book publishing company offering professional editing, design, publishing and distribution with 100% author ownership.",

    alternates: {
        canonical: "https://www.thecollingwoodpress.com/about-us/",
    },
};


// const aboutPageSchema = {
//     "@context": "https://schema.org",
//     "@graph": [
//         {
//             "@type": "AboutPage",
//             "@id": "https://www.thecollingwoodpress.com/about-us/#webpage",
//             "url": "https://www.thecollingwoodpress.com/about-us/",
//             "name": "About Us | Book Publishing Company | The Collingwood Press",
//             "description": "Learn about The Collingwood Press, an independent book publishing company dedicated to helping authors through professional ghostwriting, editing, publishing, marketing, and audiobook production. Discover our author-focused approach, mission, values, publishing team, and industry affiliations.",
//             "isPartOf": {
//                 "@type": "WebSite",
//                 "@id": "https://www.thecollingwoodpress.com/#website"
//             },
//             "about": {
//                 "@type": "LocalBusiness",
//                 "@id": "https://www.thecollingwoodpress.com/#organization"
//             },
//             "mainEntity": {
//                 "@type": "LocalBusiness",
//                 "@id": "https://www.thecollingwoodpress.com/#organization"
//             },
//             "breadcrumb": {
//                 "@id": "https://www.thecollingwoodpress.com/about-us/#breadcrumb"
//             },
//             "inLanguage": "en-US"
//         },
//         {
//             "@type": "BreadcrumbList",
//             "@id": "https://www.thecollingwoodpress.com/about-us/#breadcrumb",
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
//                     "name": "About Us",
//                     "item": "https://www.thecollingwoodpress.com/about-us/"
//                 }
//             ]
//         }
//     ]
// };


const coreValues = [
    {
        icon: BookOpen,
        title: "Editorial Honesty",
        desc: "We provide honest, constructive feedback to help every manuscript reach its full potential.",
    },
    {
        icon: Award,
        title: "Production Quality",
        desc: "From custom book design to final proofing, we maintain professional production standards.",
    },
    {
        icon: ShieldCheck,
        title: "Author Ownership",
        desc: "Authors retain ownership of their copyright, master files, and royalties, as outlined in their publishing agreements.",
    },
    {
        icon: MessageCircle,
        title: "Direct Communication",
        desc: "Every author receives direct guidance and support from a dedicated publishing professional.",
    },
];
const defaultDescription = (
    <>
        <span className="text-white  text-base font-semibold">Helping authors bring their stories to life.</span>
        <br />
        Founded in 2009, The Collingwood Press helps independent authors bring their books to life through professional ghostwriting, editing, publishing, marketing, and audiobook production. We combine expert support with personalized service, ensuring authors retain control of their work, copyright, and royalties.<br />
        <span className="text-white text-base font-semibold">Your book. Your rights. Your publishing journey.</span>
    </>
);


export default function AboutUsPage() {
    return (

        <>
            <main className="bg-white text-ink">
                <HeroSection
                    className="about-hero-gradient relative overflow-hidden paper-grain pt-14 pb-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-white/10 text-white"
                    eyebrow="Founded in 2009. Subsidiary of Hambone Publishers LLC."
                    title="A Book Publishing Company"
                    highlightText="Built Around the Author"
                    description={defaultDescription}
                    button={false}
                    guarantees={[]}
                />

                <StatBar stats={AboutStats} />

                <HeritageEthosSection />

                <CoreValuesSection coreValues={coreValues} />

                <MarketingServices />

                <PartnersAffiliationsSection partners={partners} />

                <AiResourcesSection aiPolicyData={aiPolicyData} />
            </main>


            <script
                id="aboutus-organization-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(aboutUsOrganizationSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="aboutus-website-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(aboutUsWebsiteSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="aboutus-professional-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(aboutUsProfessionalServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="aboutus-aboutpage-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(aboutUsAboutPageSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="aboutus-breadcrumb-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(aboutUsBreadcrumbSchema).replace(/</g, "\\u003c"),
                }}
            />

        </>
    );
}
