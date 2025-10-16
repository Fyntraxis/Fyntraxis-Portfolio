import React from "react";
import Footer from "./Footer";

const Privacy = () => {
  return (
    <div>
      <div className="bg-white text-gray-800 px-6 md:px-20 py-10 leading-relaxed">
        <h1 className="text-xl font-medium mb-6 text-center text-blue-700 pt-3">
          Privacy Policy – Fyntraxis
        </h1>

        <p className="text-center text-sm text-gray-500 mb-10">
          October 2025
        </p>

        <section className="space-y-6">
          <div>
            <h2 className="font-semibold text-lg mb-2">1. Information Collection</h2>
            <p>
              We may collect personal information such as your name, email
              address, and contact details when you interact with our website or
              contact us. We may also collect non-personal information like browser
              type, device, and analytics data.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">2. Use of Information</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>Respond to inquiries and provide services</li>
              <li>Improve our website and services</li>
              <li>Send updates or communications if you opt-in</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">3. Data Protection</h2>
            <p>
              We store your data securely and do not share it with third parties
              except when required by law.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">4. Cookies</h2>
            <p>
              Our website may use cookies for analytics and to enhance user
              experience. You can disable cookies in your browser, but some
              features may not work properly.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">
              5. Third-Party Links & Products
            </h2>
            <p>
              Our website may contain links to external sites, products, or
              services. Fyntraxis is not responsible for the privacy practices or
              content of these third-party sites.
            </p>
            <p className="mt-2 italic text-gray-700">
              Disclaimer: All product names, logos, and brands mentioned on this
              website are the property of their respective owners. All company,
              product, and service names used are for identification purposes only.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">6. User Rights</h2>
            <p>
              You can request deletion of your personal information or opt-out of
              communications at any time by contacting us at{" "}
              <a
                href="mailto:teamfyntraxis@gmail.com"
                className="text-blue-600 underline"
              >
                team@fyntraxis.in
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">7. Changes to Privacy Policy</h2>
            <p>
              We may update this policy occasionally. Continued use of our website
              indicates your acceptance of the updated policy.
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

export default Privacy;
