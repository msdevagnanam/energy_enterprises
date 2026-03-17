export default function AboutSection() {
  return (
    <div id="about" className="bg-white-smoke py-16">  

          <h2 className="text-3xl md:text-3xl font-bold text-center text-blue-800 mb-6 bottom-12">
            About Us
          </h2>

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-10 items-center">
             
        {/* left image */}
        <div className="flex justify-center">
          <img
            src="/images/About US.png"
            alt="Water Purifier"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </div>

        {/* right content */}
        <div>


          <p className="text-gray-600 leading-relaxed">
            ENERGY ENTERPRISES is a trusted water treatment solution provider with over 15 years of
experience. We provide professional water treatment solutions for homes, villas, apartments,
commercial buildings and industries. Our Parryware hard water solutions help protect plumbing
systems, appliances and improve overall water quality.<br  />


           Our products are designed to fight water-borne diseases by purifying water using Ultraviolet Disinfection, Reverse Osmosis as well as other proven technologies. Our goal is to provide individuals and companies in need of clean water solutions with products to help improve their well-being. We are dedicated to improving human health around the world.
          </p>

        </div>

      </div>

    </div>
  );
}