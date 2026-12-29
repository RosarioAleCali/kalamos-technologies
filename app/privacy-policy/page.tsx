import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Kalamos Technologies collects, uses, and protects your information when you use our website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <div className="mt-20 px-6 py-12 max-w-3xl mx-auto bg-white text-gray-800 leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: June 18, 2025</p>

      <div className="space-y-6">
        <p>
          This Privacy Policy describes Our policies and procedures on the
          collection, use and disclosure of Your information when You use the
          Service and tells You about Your privacy rights and how the law
          protects You.
        </p>
        <p>
          We use Your Personal data to provide and improve the Service. By
          using the Service, You agree to the collection and use of information
          in accordance with this Privacy Policy. This Privacy Policy has been
          created with the help of the{' '}
          <a
            href="https://www.termsfeed.com/privacy-policy-generator/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600 hover:text-blue-800"
          >
            Privacy Policy Generator
          </a>
          .
        </p>

        <h2 className="text-2xl font-semibold mt-10">Interpretation and Definitions</h2>
        <h3 className="text-xl font-semibold mt-6">Interpretation</h3>
        <p>
          The words of which the initial letter is capitalized have meanings
          defined under the following conditions. The following definitions
          shall have the same meaning regardless of whether they appear in
          singular or in plural.
        </p>

        <h3 className="text-xl font-semibold mt-6">Definitions</h3>
        <p>For the purposes of this Privacy Policy:</p>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Account</strong> means a unique account created for You to
            access our Service or parts of our Service.
          </li>
          <li>
            <strong>Affiliate</strong> means an entity that controls, is
            controlled by or is under common control with a party.
          </li>
          <li>
            <strong>Company</strong> refers to Kalamos Technologies Inc., 250 Davis
            Drive, Newmarket, ON L3Y 7T7.
          </li>
          <li>
            <strong>Cookies</strong> are small files placed on Your device by a website.
          </li>
          <li>
            <strong>Country</strong> refers to: Ontario, Canada
          </li>
          <li>
            <strong>Device</strong> means any device that can access the Service.
          </li>
          <li>
            <strong>Personal Data</strong> is any information that relates to an
            identified or identifiable individual.
          </li>
          <li>
            <strong>Service</strong> refers to the Website.
          </li>
          <li>
            <strong>Service Provider</strong> means any natural or legal person who
            processes data on behalf of the Company.
          </li>
          <li>
            <strong>Usage Data</strong> refers to data collected automatically.
          </li>
          <li>
            <strong>Website</strong> refers to Kalamos Technologies Inc., accessible from{' '}
            <a
              href="https://kalamos.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-600 hover:text-blue-800"
            >
              kalamos.tech
            </a>
          </li>
          <li>
            <strong>You</strong> means the individual accessing or using the Service.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10">Collecting and Using Your Personal Data</h2>
        <h3 className="text-xl font-semibold mt-6">Types of Data Collected</h3>
        <h4 className="text-lg font-semibold mt-4">Personal Data</h4>
        <p>
          While using Our Service, We may ask You to provide Us with certain
          personally identifiable information.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li>Email address</li>
          <li>First name and last name</li>
          <li>Usage Data</li>
        </ul>

        <h4 className="text-lg font-semibold mt-4">Usage Data</h4>
        <p>
          Usage Data may include information such as Your Device&apos;s Internet
          Protocol address, browser type, pages visited, etc.
        </p>

        <h4 className="text-lg font-semibold mt-4">Tracking Technologies and Cookies</h4>
        <p>
          We use Cookies and similar tracking technologies to track activity on
          Our Service.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Cookies or Browser Cookies:</strong> Small files placed on
            Your Device.
          </li>
          <li>
            <strong>Web Beacons:</strong> Electronic files that allow the
            Company to count users or gather statistics.
          </li>
        </ul>

        <p>
          Cookies can be &quot;Persistent&quot; or &quot;Session&quot; Cookies. Persistent Cookies
          remain on Your computer or mobile device when You go offline, while
          Session Cookies are deleted once You close Your browser.
        </p>

        <p>
          We use both types of Cookies for different purposes, such as ensuring
          authentication, remembering preferences, and improving performance.
        </p>

        <h3 className="text-xl font-semibold mt-6">Use of Your Personal Data</h3>
        <p>The Company may use Personal Data for the following purposes:</p>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>To provide and maintain our Service</strong></li>
          <li><strong>To manage Your Account</strong></li>
          <li><strong>For the performance of a contract</strong></li>
          <li><strong>To contact You</strong></li>
          <li><strong>To provide You</strong> with news and special offers</li>
          <li><strong>To manage Your requests</strong></li>
          <li><strong>For business transfers</strong></li>
          <li><strong>For other purposes</strong></li>
        </ul>

        <h3 className="text-xl font-semibold mt-6">Retention and Security of Your Personal Data</h3>
        <p>
          We retain Your Personal Data only for as long as necessary and take
          appropriate security measures to protect it.
        </p>

        <h2 className="text-2xl font-semibold mt-10">Children&apos;s Privacy</h2>
        <p>
          Our Service does not address anyone under the age of 13. If You are a
          parent or guardian and You are aware that Your child has provided Us
          with Personal Data, please contact Us.
        </p>

        <h2 className="text-2xl font-semibold mt-10">Links to Other Websites</h2>
        <p>
          Our Service may contain links to other websites. We are not
          responsible for their content or privacy policies.
        </p>

        <h2 className="text-2xl font-semibold mt-10">Changes to This Privacy Policy</h2>
        <p>
          We may update Our Privacy Policy from time to time. We will notify
          You of any changes by posting the new Privacy Policy on this page.
        </p>

        <h2 className="text-2xl font-semibold mt-10">Contact Us</h2>
        <p>If you have any questions about this Privacy Policy:</p>
        <ul className="list-disc list-inside space-y-2">
          <li>
            Website: <a href="https://kalamos.tech" target="_blank" rel="noopener noreferrer" className="underline text-blue-600 hover:text-blue-800">kalamos.tech</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
