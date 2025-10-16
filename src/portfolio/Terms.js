import React from "react";
import Footer from "./Footer";

const Terms = () => {
  return (
    <div>
      <div className="bg-white text-gray-800 px-6 md:px-20 py-10 leading-relaxed">
        <h1 className="text-xl font-medium mb-6 text-center text-blue-700 pt-3">
          Terms & Conditions – Fyntraxis
        </h1>

        <p className="text-center text-sm text-gray-500 mb-10">
          October 2025
        </p>

        <section className="space-y-6">
          <div>
            <h2 className="font-semibold text-lg mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing or using this website, you agree to comply with these
              terms.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">2. Services</h2>
            <p>
              Fyntraxis is a student-led creative studio offering web devlopment and applications,
              UI/UX design, social media handles and creative digital solutions to individuals and businesses.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">3. User Responsibilities</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>You agree to provide accurate information when contacting or registering.</li>
              <li>You will not misuse the website, disrupt services, or attempt unauthorized access.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">
              4. Intellectual Property & Disclaimer
            </h2>
            <p>
              All content on this website, including logos, images, text, and
              designs and it's Unauthorized use, reproduction, or distribution is prohibited.
            </p>
            <p className="mt-2 italic text-gray-700">
              Disclaimer: All product names, logos, and brands mentioned on this
              website are the property of their respective owners. All company,
              product, and service names used are for identification purposes only.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">5. Payment & Refund Policy</h2>
            <p>
              For paid services, payment terms will be communicated individually.
              Refunds are subject to our service agreements and project policies.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">6. Limitation of Liability</h2>
            <p>
              Fyntraxis is not responsible for any indirect, incidental, or
              consequential damages arising from the use of this website or
              services.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">7. Termination</h2>
            <p>
              We reserve the right to terminate access to our website or services
              if these terms are violated.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">8. Changes to Terms</h2>
            <p>
              Fyntraxis may update these terms at any time. Continued use of our
              website implies acceptance of the updated terms.
            </p>
          </div>
        </section>

        <div className="mt-10 text-center text-sm text-gray-500">
          <p>Fyntraxis.in | 6362860907 | team@fyntraxis.in</p>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Terms;
