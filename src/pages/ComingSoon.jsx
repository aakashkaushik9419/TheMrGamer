import React from "react";
import { Helmet } from "react-helmet-async"; // Import Helmet for SEO
import char from '../assets/Logo - 1.webp';

function ComingSoon() {
    return (
        <>
            {/* SEO and OG Meta Tags */}
            <Helmet>
                <title>Coming Soon | The Mr. Gamer</title>
                <meta
                    name="description"
                    content="Exciting features and updates are on their way! Stay tuned to The Mr. Gamer for the latest gaming news, reviews, and more."
                />
                <meta
                    name="keywords"
                    content="Coming soon, The Mr. Gamer updates, new gaming features, exciting updates"
                />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Coming Soon | The Mr. Gamer" />
                <meta
                    property="og:description"
                    content="Something amazing is coming your way! Check back soon for the latest updates from The Mr. Gamer."
                />
                <meta
                    property="og:image"
                    content="https://themrgamer.com/assets/tmgl-B_KmKoA0.webp" // Replace with an appropriate image URL
                />
                <meta property="og:url" content="https://themrgamer.com/ComingSoon" />
                <meta property="og:site_name" content="The Mr. Gamer" />
            </Helmet>

            {/* Page Content */}
            <div className="relative h-screen max-w-full text-gray-200 flex justify-center items-center">
                <div
                    className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-40"
                    style={{ backgroundImage: `url(${char})` }}
                ></div>
                <h2
                    className="relative text-[4rem] text-[#252839] uppercase stroke-[1px] stroke-[#383d52] font-bold mx-auto break-words overflow-hidden"
                    data-text="Coming&nbsp;Soon..."
                >
                    Coming&nbsp;Soon...
                    <span
                        className="absolute inset-0 text-black w-0 h-full mx-auto break-words overflow-hidden"
                        style={{
                            WebkitTextStroke: '2px white',
                            animation: 'textAnimation 5s linear infinite',
                        }}
                    >
                        Coming&nbsp;Soon...
                    </span>
                </h2>
            </div>
        </>
    );
}

export default ComingSoon;
