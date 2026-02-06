import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* Page Header */}
      <header className="relative h-[40vh] w-full bg-black">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-gray-900 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold">Privacy Policy</h1>
          <p className="mt-4 text-xl md:text-2xl max-w-3xl">
            Your privacy matters to us. Learn how we handle your information.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 space-y-8">
        <section>
          <h2 className="text-3xl font-bold mb-4">Effective Date</h2>
          <p className="text-gray-200">01-Jan-2025</p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Information We Collect</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-200">
            <li><strong>Personal Information:</strong> Name, Email address, Contact details (if applicable).</li>
            <li><strong>Non-Personal Information:</strong> Browser type and version, IP address, Device information, Interaction data.</li>
            <li><strong>Cookies and Tracking Technologies:</strong> Used to optimize your user experience.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-200">
            <li>To operate and improve our services.</li>
            <li>To customize user experiences.</li>
            <li>To ensure security and prevent misuse.</li>
            <li>To send updates and promotions (with consent).</li>
            <li>For analytics and reporting purposes.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">How We Share Your Information</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-200">
            <li><strong>Service Providers:</strong> Third-party vendors assisting operations.</li>
            <li><strong>Legal Requirements:</strong> To comply with laws or legal processes.</li>
            <li><strong>Business Transfers:</strong> During mergers or restructuring.</li>
          </ul>
          <p className="text-gray-200 mt-4">We do <strong>not</strong> sell, rent, or trade your personal information.</p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Data Protection</h2>
          <p className="text-gray-200">
            We implement a variety of measures to protect your data from unauthorized access, loss, or misuse. However, no system guarantees absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Your Privacy Rights</h2>
          <p className="text-gray-200">
            Depending on your location, you may have rights to access, correct, or delete your personal data, as well as to opt-out of marketing communications.
          </p>
          <p className="text-gray-200 mt-4">To exercise these rights, contact us at <a href="mailto:contact@themrgamer.com" className="text-blue-400 underline">contact@themrgamer.com</a>.</p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Third-Party Links</h2>
          <p className="text-gray-200">
            Our website may contain links to third-party websites. This policy does not apply to those platforms. Please review their privacy policies independently.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Children’s Privacy</h2>
          <p className="text-gray-200">
            We do not knowingly collect information from children under 13. If we discover such data has been collected, we will delete it immediately.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Changes to This Privacy Policy</h2>
          <p className="text-gray-200">
            We reserve the right to update this Privacy Policy at any time. The "Effective Date" will reflect the latest changes. Please review periodically.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-200">
            For questions or concerns regarding this Privacy Policy, contact us:
          </p>
          <ul className="list-none space-y-2 mt-4 text-gray-200">
            <li><strong>Email:</strong> <a href="mailto:contact@themrgamer.com" className="text-blue-400 underline">contact@themrgamer.com</a></li>
            <li><strong>Website:</strong> <a href="https://themrgamer.com" className="text-blue-400 underline">themrgamer.com</a></li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default PrivacyPolicy;

