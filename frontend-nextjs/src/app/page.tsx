import Image from "next/image";
import Link from "next/link";
import { apiService, type SiteInfo } from "@/lib/api";
import { handleApiError } from "@/lib/utils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "The FamilyHUB Foundation - Supporting immigrant families in finding stability in Canada",
};

// This page uses SSG with revalidation for optimal SEO and performance
export const revalidate = 3600; // Revalidate every hour

async function getSiteInfo(): Promise<SiteInfo | null> {
  try {
    return await apiService.getSiteInfo();
  } catch (error) {
    return handleApiError(error, {
      name: "The FamilyHUB Foundation",
      description: "An open source organization with a community of contributors, mentors and individuals interested in supporting and guiding immigrant families in finding stability in Canada.",
      mission_statement: "The FamilyHUB Foundation serves as a central support hub tailored specifically for immigrant families with children.",
      version: "2.0.0"
    });
  }
}

export default async function Home() {
  const siteInfo = await getSiteInfo();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center bg-no-repeat pt-20" style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/assets/images/Family.png')",
        minHeight: 'calc(100vh - 5rem)'
      }}>
        <div className="flex items-center justify-center min-h-[calc(100vh-5rem)] px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            {/* Large Logo for Hero Section */}
            <div className="mb-12">
              <Image
                src="/assets/images/logo.png"
                alt="The FamilyHUB Foundation"
                width={300}
                height={300}
                className="w-56 md:w-64 mx-auto brightness-50"
                style={{ filter: 'brightness(50)' }}
                priority
              />
            </div>

            <p className="text-base md:text-lg mb-12 leading-relaxed max-w-3xl mx-auto font-light text-shadow">
              {siteInfo?.description || "...an open source organization with a community of contributors, mentors and individuals interested in supporting and guiding immigrant families in finding stability in Canada."}
            </p>

            <Link
              href="/get-involved"
              className="inline-block bg-white text-familyhub-orange text-primary px-8 py-3 rounded-full text-base font-bold hover:bg-gray-100 transition-all duration-300 uppercase tracking-wider shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              GET INVOLVED
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Building A Thriving Community Through Families.</h2>
            <div className="flex justify-center mb-8">
              <span className="w-24 h-2 bg-primary inline-block"></span>
            </div>
            <div className="max-w-4xl mx-auto">
              <p className="text-base text-gray-700 leading-relaxed">
                The FamilyHUB Foundation serves as a central support hub tailored specifically for immigrant families with children. These families often encounter significant challenges during their transitional phase into Canada. Navigating the complexities of integration can prove daunting, but with access to the right resources and knowledge, many hurdles can be overcome. Our mission is to establish a comprehensive one-stop destination where essential resources are readily available and support is extended. This inclusive space aims to foster connections among immigrant families, providing them with vital guidance on navigating the transition process with dignity and ease.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8">PROJECTS</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Moms with Teens */}
            <div className="text-center">
              <Link href="/moms_with_teens" className="block">
                <Image
                  src="/assets/images/moms2.png"
                  alt="Moms with Teens"
                  width={200}
                  height={150}
                  className="w-full h-32 mx-auto mb-4 object-cover rounded-lg"
                />
              </Link>
              <h6 className="text-lg font-semibold mb-2">Moms with Teens</h6>
              <p className="text-gray-600 text-sm">
                Mom's with Teens is an initiative to support/empower moms with children from Grades 7 - 12
              </p>
            </div>

            {/* Expressive Ink */}
            <div className="text-center">
              <Link href="/expressive_ink" className="block">
                <Image
                  src="/assets/images/ink2.png"
                  alt="Expressive Ink"
                  width={200}
                  height={150}
                  className="w-full h-32 mx-auto mb-4 object-cover rounded-lg"
                />
              </Link>
              <h6 className="text-lg font-semibold mb-2">Expressive Ink</h6>
              <p className="text-gray-600 text-sm">
                Creative writing club designed to support the mental health and emotional well-being of teenagers.
              </p>
            </div>

            {/* Marriage Mentorship */}
            <div className="text-center">
              <Image
                src="/assets/images/mar2.png"
                alt="Marriage Mentorship"
                width={200}
                height={150}
                className="w-full h-32 mx-auto mb-4 object-cover rounded-lg"
              />
              <h6 className="text-lg font-semibold mb-2">Marriage Mentorship</h6>
              <p className="text-gray-600 text-sm">
                Our marriage mentors play a crucial role in providing vital guidance, support, and counselling to couples navigating the complexities of marriage.
              </p>
            </div>

            {/* Dads on a Mission */}
            <div className="text-center">
              <Image
                src="/assets/images/dads.png"
                alt="Dads on a Mission"
                width={200}
                height={150}
                className="w-full h-32 mx-auto mb-4 object-cover rounded-lg"
              />
              <h6 className="text-lg font-semibold mb-2">Dads on a Mission</h6>
              <p className="text-gray-600 text-sm">
                Celebrating the fathers as they navigate the intricacies of modern fatherhood, driven by passion to leave a lasting legacy for their families and communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Our Mission Section */}
      <section className="py-12 bg-familyhub-orange">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Support Our Mission
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Your donation helps us provide essential resources, programs, and support to immigrant families building new lives in Canada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/donate"
                className="bg-white text-familyhub-orange px-6 py-3 rounded-lg font-bold text-base hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                Donate Now
              </Link>
              <Link
                href="/about_us"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-bold text-base hover:bg-white hover:text-familyhub-orange transition-colors duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Section */}
      <section className="bg-cover bg-center bg-no-repeat text-white" style={{
        backgroundImage: "url('/assets/images/handshake.png')"
      }}>
        <div className="bg-black bg-opacity-50 py-16">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h3 className="text-xl md:text-2xl font-bold mb-6">
              <strong>PARTNER WITH US</strong>
            </h3>
            <p className="text-base mb-12 leading-relaxed">
              We welcome volunteer service from anyone with experience, training and idea on general matters that will support new immigrants in their journey to finding fulfilment in Canada.
            </p>

            <hr className="border-t border-white opacity-90 w-3/5 mx-auto mb-8" />

            <div>
              <Link
                href="/contact_us?form_type=join-us"
                className="inline-block bg-white text-familyhub-orange text-primary px-8 py-3 rounded-full text-base font-bold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                JOIN US
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
